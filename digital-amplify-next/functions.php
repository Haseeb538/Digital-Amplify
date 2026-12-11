<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('html5', ['search-form', 'gallery', 'caption', 'style', 'script']);
    register_nav_menus(['primary' => __('Primary', 'digital-amplify-next')]);
});

add_action('wp_enqueue_scripts', function () {
    $version = wp_get_theme()->get('Version');
    wp_enqueue_style('dan-style', get_stylesheet_uri(), [], $version);
    wp_enqueue_style('dan-editorial', get_theme_file_uri('assets/editorial.css'), ['dan-style'], $version);
    wp_enqueue_style('dan-quality', get_theme_file_uri('assets/quality.css'), ['dan-editorial'], (string) filemtime(get_theme_file_path('assets/quality.css')));
    wp_enqueue_script('dan-ui', get_theme_file_uri('assets/js/ui.js'), [], (string) filemtime(get_theme_file_path('assets/js/ui.js')), ['in_footer' => true, 'strategy' => 'defer']);
    wp_enqueue_style('dan-service-navigation', get_theme_file_uri('assets/service-navigation.css'), ['dan-quality'], (string) filemtime(get_theme_file_path('assets/service-navigation.css')));
    wp_enqueue_script('dan-service-navigation', get_theme_file_uri('assets/js/service-navigation.js'), ['dan-ui'], (string) filemtime(get_theme_file_path('assets/js/service-navigation.js')), ['in_footer' => true, 'strategy' => 'defer']);
    $catalogue = dan_current_catalogue_page();
    if (dan_is_premium_portfolio() || ($catalogue && isset(dan_premium_services()[$catalogue->post_name]) && !dan_catalogue_lab())) {
        wp_enqueue_style('dan-premium', get_theme_file_uri('assets/premium.css'), ['dan-service-detail'], (string) filemtime(get_theme_file_path('assets/premium.css')));
        if ($catalogue && $catalogue->post_name === 'creative-digital-experiences') {
            wp_enqueue_style('dan-creative-experiences', get_theme_file_uri('assets/creative-experiences.css'), ['dan-premium'], (string) filemtime(get_theme_file_path('assets/creative-experiences.css')));
        } else {
            wp_enqueue_script('dan-premium', get_theme_file_uri('assets/js/premium.js'), [], (string) filemtime(get_theme_file_path('assets/js/premium.js')), ['in_footer' => true, 'strategy' => 'defer']);
        }
    }
    if (($catalogue && !dan_catalogue_lab()) || dan_is_premium_portfolio()) {
        wp_enqueue_style('dan-service-detail', get_theme_file_uri('assets/service-detail.css'), ['dan-brand-colors'], (string) filemtime(get_theme_file_path('assets/service-detail.css')));
        wp_enqueue_script('dan-service-detail', get_theme_file_uri('assets/js/service-detail.js'), [], (string) filemtime(get_theme_file_path('assets/js/service-detail.js')), ['in_footer' => true, 'strategy' => 'defer']);
        return;
    }
    $about = dan_is_about();
    $services = dan_is_services();
    $experience = dan_is_experience();
    if (!is_front_page() && !$about && !$services && !$experience) {
        return;
    }
    if (is_front_page() && !$about && !$services && !$experience) {
        wp_enqueue_script('dan-editorial', get_theme_file_uri('assets/js/editorial.js'), [], (string) filemtime(get_theme_file_path('assets/js/editorial.js')), ['in_footer' => true, 'strategy' => 'defer']);
    } else {
    wp_enqueue_script('dan-gsap', get_theme_file_uri('assets/vendor/gsap.min.js'), [], '3.13.0', true);
    wp_enqueue_script('dan-scroll-trigger', get_theme_file_uri('assets/vendor/ScrollTrigger.min.js'), ['dan-gsap'], '3.13.0', true);
    wp_enqueue_script('dan-editorial', get_theme_file_uri('assets/js/editorial.js'), ['dan-scroll-trigger'], (string) filemtime(get_theme_file_path('assets/js/editorial.js')), ['in_footer' => true, 'strategy' => 'defer']);
    }
    if ($experience) {
        wp_enqueue_style('dan-experience', get_theme_file_uri('assets/experience.css'), ['dan-editorial'], $version);
        wp_enqueue_script('dan-experience', get_theme_file_uri('assets/js/experience.js'), ['dan-editorial'], $version, ['in_footer' => true, 'strategy' => 'defer']);
        return;
    }
    if ($about) {
        wp_enqueue_style('dan-about', get_theme_file_uri('assets/about.css'), ['dan-editorial'], $version);
        wp_enqueue_script('dan-about', get_theme_file_uri('assets/js/about.js'), ['dan-editorial'], $version, ['in_footer' => true, 'strategy' => 'defer']);
        return;
    }
    if ($services) {
        wp_enqueue_style('dan-services', get_theme_file_uri('assets/services.css'), ['dan-editorial'], $version);
        wp_enqueue_script('dan-services', get_theme_file_uri('assets/js/services.js'), ['dan-editorial'], $version, ['in_footer' => true, 'strategy' => 'defer']);
        return;
    }
    wp_enqueue_style('dan-unbound', get_theme_file_uri('assets/unbound.css'), ['dan-editorial'], (string) filemtime(get_theme_file_path('assets/unbound.css')));
    wp_enqueue_style('dan-handoff', get_theme_file_uri('assets/handoff.css'), ['dan-unbound','dan-quality'], (string) filemtime(get_theme_file_path('assets/handoff.css')));
    wp_enqueue_style('dan-below-hero', get_theme_file_uri('assets/below-hero.css'), ['dan-handoff'], (string) filemtime(get_theme_file_path('assets/below-hero.css')));
    wp_enqueue_script_module('dan-below-hero', get_theme_file_uri('assets/js/below-hero.js'), [], (string) filemtime(get_theme_file_path('assets/js/below-hero.js')));
    wp_enqueue_script_module('dan-unbound', get_theme_file_uri('assets/js/unbound.js'), [], (string) filemtime(get_theme_file_path('assets/js/unbound.js')));
});

add_action('customize_register', function ($customize) {
    $customize->add_section('dan_awakening', ['title' => __('The Awakening', 'digital-amplify-next')]);
    $fields = [
        'eyebrow' => ['Eyebrow', 'Independent digital creative agency', 'sanitize_text_field'],
        'headline_first' => ['Headline, first line', 'Beyond the', 'sanitize_text_field'],
        'headline_second' => ['Headline, second line', 'Ordinary.', 'sanitize_text_field'],
        'description' => ['Supporting text', 'We design, build and amplify digital experiences that make brands impossible to ignore.', 'sanitize_textarea_field'],
        'project_url' => ['Start a Project URL', '', 'esc_url_raw'],
    ];
    foreach ($fields as $key => [$label, $default, $sanitize]) {
        $id = 'dan_' . $key;
        $customize->add_setting($id, ['default' => $default, 'sanitize_callback' => $sanitize]);
        $customize->add_control($id, ['section' => 'dan_awakening', 'label' => $label]);
    }
    foreach (['showreel' => ['Showreel', 'video'], 'poster' => ['Hero fallback image', 'image']] as $key => [$label, $type]) {
        $id = 'dan_' . $key;
        $customize->add_setting($id, ['sanitize_callback' => 'absint']);
        $customize->add_control(new WP_Customize_Media_Control($customize, $id, [
            'section' => 'dan_awakening', 'label' => $label, 'mime_type' => $type,
        ]));
    }
});

function dan_page_url(string $slug): string
{
    $page = get_page_by_path($slug);
    return $page && $page->post_status === 'publish' ? get_permalink($page) : '';
}

function dan_brand(): void
{
    if (has_custom_logo()) {
        the_custom_logo();
        return;
    }
    ?>
    <a class="brand" href="<?php echo esc_url(home_url('/')); ?>">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <path fill="#FF5A1F" d="M2 21 20 3l5 5L7 26l-5 4zm14 1 11-11 4 5-10 10z"/>
        </svg>
        <span>Digital<br>Amplify</span>
    </a>
    <?php
}


function dan_creative_worlds(): array
{
    $worlds = [
        'creative-digital-experiences' => ['Creative Digital Experiences', 'Immersive installations, experimental interfaces and interactive environments that invite people to explore.'],
        'web-design-development' => ['Web Design & Development', 'Editorial design and responsive development that carry one coherent experience from desktop to mobile.'],
        'branding-identity' => ['Branding & Identity', 'Distinctive identity systems built to work across typography, packaging, social profiles and campaigns.'],
        '3d-motion' => ['3D & Motion Experiences', 'Sculptural forms, real-time 3D and motion that make a story tangible.'],
        'growth-marketing' => ['Growth Marketing', 'Campaign creative and audience planning that connect the brand to the people it needs to reach.'],
    ];
    foreach ($worlds as $slug => &$world) {
        $world[1] = get_theme_mod('dan_service_' . $slug, $world[1]) ?: $world[1];
    }
    unset($world);
    return $worlds;
}
require_once get_theme_file_path('portfolio-content.php');

require_once get_theme_file_path('editorial-content.php');
require_once get_theme_file_path('inquiry.php');

require_once get_theme_file_path('about-content.php');

require_once get_theme_file_path('services-content.php');
require_once get_theme_file_path('service-catalogue.php');
require_once get_theme_file_path('premium-content.php');
require_once get_theme_file_path('premium-portfolio.php');
require_once get_theme_file_path('service-install.php');

require_once get_theme_file_path('navigation.php');

require_once get_theme_file_path('experience-content.php');

add_action('wp_enqueue_scripts', static function () {
    wp_enqueue_style('dan-brand-colors', get_theme_file_uri('assets/brand-colors.css'), ['dan-editorial'], (string) filemtime(get_theme_file_path('assets/brand-colors.css')));
}, 30);

add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style('dan-site-rhythm', get_theme_file_uri('assets/site-rhythm.css'), ['dan-brand-colors'], (string) filemtime(get_theme_file_path('assets/site-rhythm.css')));
}, 40);
