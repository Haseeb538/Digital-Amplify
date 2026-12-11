<?php
/**
 * The featured work uses one set of WordPress theme settings for the live
 * portfolio, the responsive device artwork, and the cinematic display.
 */
function dan_featured_project(): array
{
    $defaults = [
        'name' => 'VANTA FORM',
        'eyebrow' => 'INDEPENDENT ARCHITECTURE STUDIO',
        'headline_first' => 'Space shapes',
        'headline_second' => 'experience.',
        'description' => 'An independent concept exploring how architecture can inform a digital identity. The experience pairs a restrained editorial layout with a responsive project presentation and a visual system that extends across print and social.',
    ];
    $project = [];
    foreach ($defaults as $key => $default) {
        $value = get_theme_mod('dan_featured_' . $key, $default);
        $project[$key] = $value !== '' ? $value : $default;
    }
    $image_id = (int) get_theme_mod('dan_featured_image');
    $project['image'] = wp_get_attachment_image_url($image_id, 'full') ?: get_theme_file_uri('assets/media/vanta-project.webp');
    $project['nav'] = ['Projects', 'Studio', 'Contact'];
    $project['index'] = '01 / 03';
    $project['action'] = 'Explore projects   ↗';
    return $project;
}

add_action('customize_register', static function ($customize): void {
    $customize->add_section('dan_featured_work', ['title' => __('Featured work', 'digital-amplify-next')]);
    foreach ([
        'name' => 'Project name',
        'eyebrow' => 'Project eyebrow',
        'headline_first' => 'Headline, first line',
        'headline_second' => 'Headline, second line',
        'description' => 'Project detail description',
    ] as $key => $label) {
        $id = 'dan_featured_' . $key;
        $customize->add_setting($id, [
            'sanitize_callback' => $key === 'description' ? 'sanitize_textarea_field' : 'sanitize_text_field',
        ]);
        $customize->add_control($id, [
            'section' => 'dan_featured_work',
            'label' => $label,
            'type' => $key === 'description' ? 'textarea' : 'text',
        ]);
    }
    $customize->add_setting('dan_featured_image', ['sanitize_callback' => 'absint']);
    $customize->add_control(new WP_Customize_Media_Control($customize, 'dan_featured_image', [
        'section' => 'dan_featured_work',
        'label' => __('Project artwork', 'digital-amplify-next'),
        'mime_type' => 'image',
    ]));
});
