<?php
defined('ABSPATH') || exit;

function dan_is_experience(): bool
{
    return is_page('creative-digital-experiences') || is_page_template('page-experience.php');
}

function dan_experience_capabilities(): array
{
    return [
        'websites' => ['Immersive websites', 'Cinematic websites, scroll-driven storytelling and WebGL experiences that give visitors a reason to explore.'],
        'interactive' => ['Interactive experiences', 'Digital presentations, configurators and responsive interfaces that let people explore a product at their own pace.'],
        'installations' => ['Digital installations', 'Conceptual exhibition environments, large-scale displays and imagery designed for physical space.'],
        'technology' => ['Creative technology', 'Generative visuals, experimental interfaces and creative coding that make unfamiliar ideas tangible.'],
    ];
}

function dan_experience_faq(): array
{
    return [
        ['What is an immersive digital experience?', 'It is a digital experience that invites participation through movement, interaction or spatial storytelling.'],
        ['Can interactive experiences work on mobile devices?', 'Yes. We adapt controls and graphics quality for smaller screens and touch input, with a still alternative where appropriate.'],
        ['Can 3D experiences integrate with WordPress?', 'Yes. This page is a WordPress template, and the Experience Lab runs in the browser with Three.js.'],
        ['How do you optimize interactive websites?', 'We control geometry and texture sizes, load scenes progressively, and suspend rendering outside the viewport.'],
        ['Can you develop custom digital experiences for our brand?', 'Yes. Tell us what you want people to see, feel and do, and we can explore the right format with you.'],
    ];
}

function dan_experience_fields(): array
{
    $fields = [
        'hero_first' => ['Hero first line', 'Beyond'],
        'hero_second' => ['Hero second line', 'The screen.'],
        'intro' => ['Hero introduction', "We don't just create digital experiences. We create worlds you can explore."],
        'feature_name' => ['Featured project name', 'FORMA'],
        'feature_copy' => ['Featured project overview', 'A concept exhibition for an architectural identity. The installation combines a panoramic curved display, responsive editorial screens and a visual language shaped by movement.'],
        'feature_tools' => ['Featured project features and technology', 'Concept features include projection mapping, a responsive exhibition interface and motion studies. The live demonstration on this page uses Three.js and WebGL.'],
        'tech' => ['Technology description', 'Three.js and WebGL render the Lab. GSAP ScrollTrigger synchronizes the editorial sequence. JavaScript, HTML and CSS drive the interactions inside this custom WordPress theme.'],
        'cta_first' => ['Closing first line', 'Imagine more.'],
        'cta_second' => ['Closing second line', 'Experience more.'],
        'cta_label' => ['Closing button label', 'Start a Project'],
    ];
    foreach (dan_experience_capabilities() as $key => [$title, $copy]) {
        $fields[$key] = [$title . ' description', $copy];
    }
    foreach (dan_experience_faq() as $i => [$question, $answer]) {
        $fields['question_' . $i] = ['Question ' . ($i + 1), $question];
        $fields['answer_' . $i] = ['Answer ' . ($i + 1), $answer];
    }
    return $fields;
}

function dan_experience_copy(string $key, array $fields): string
{
    return (string) get_theme_mod('dan_exp_' . $key, $fields[$key][1]);
}

add_action('customize_register', static function ($customize): void {
    $customize->add_section('dan_experience', ['title' => 'Creative Digital Experiences']);
    foreach (dan_experience_fields() as $key => [$label, $default]) {
        $id = 'dan_exp_' . $key;
        $customize->add_setting($id, ['default' => $default, 'sanitize_callback' => 'sanitize_textarea_field']);
        $customize->add_control($id, ['section' => 'dan_experience', 'label' => $label, 'type' => 'textarea']);
    }
    foreach (['hero_image' => 'Hero artwork', 'feature_image' => 'Featured project artwork'] as $key => $label) {
        $id = 'dan_exp_' . $key;
        $customize->add_setting($id, ['sanitize_callback' => 'absint']);
        $customize->add_control(new WP_Customize_Media_Control($customize, $id, [
            'section' => 'dan_experience', 'label' => $label, 'mime_type' => 'image',
        ]));
    }
    $links = ['cta_url' => 'Start a Project destination', 'feature_url' => 'Featured project destination'];
    foreach (dan_creative_worlds() as $slug => [$title]) {
        if ($slug !== 'creative-digital-experiences') $links['related_' . $slug] = $title . ' destination';
    }
    foreach ($links as $key => $label) {
        $id = 'dan_exp_' . $key;
        $customize->add_setting($id, ['sanitize_callback' => 'esc_url_raw']);
        $customize->add_control($id, ['section' => 'dan_experience', 'label' => $label, 'type' => 'url']);
    }
});
