<?php
defined('ABSPATH') || exit;

function dan_is_services(): bool
{
    return is_page('services') || is_page_template('page-services.php');
}

function dan_services_data(): array
{
    return [
        'creative-digital-experiences' => ['Beyond the screen.', 'services-experience', [
            'immersive-websites' => 'Immersive websites', 'interactive-digital-experiences' => 'Interactive digital experiences',
            'interactive-product-configurators' => 'Interactive Product Configurators', 'creative-technology' => 'Creative technology', 'experimental-interfaces' => 'Experimental interfaces', 'digital-installations' => 'Digital installations',
        ]],
        'web-design-development' => ['Built differently.', 'services-web', [
            'wordpress-development' => 'WordPress Development', 'shopify-development' => 'Shopify Development', 'e-commerce-development' => 'E-Commerce Development',
            'custom-web-development' => 'Custom Web Development', 'ui-ux-design' => 'UI/UX Design', 'responsive-web-design' => 'Responsive Web Design', 'website-maintenance-support' => 'Website Maintenance & Support',
        ]],
        'branding-identity' => ['Impossible to ignore.', 'services-brand', [
            'brand-strategy' => 'Brand strategy', 'visual-identity' => 'Visual identity', 'graphic-design' => 'Graphic designing',
            'logo-design' => 'Logo design', 'packaging-design' => 'Packaging design', 'social-media-design' => 'Social media design',
        ]],
        '3d-motion' => ['Make imagination move.', 'services-motion', [
            '3d-visualization' => '3D visualization', 'motion-graphics' => 'Motion graphics', 'product-animation' => 'Product animation',
            'interactive-webgl' => 'Interactive WebGL experiences', 'cinematic-animation' => 'Cinematic animation',
        ]],
        'growth-marketing' => ['Creativity meets impact.', 'services-growth', [
            'digital-marketing-strategy' => 'Digital marketing strategy', 'social-media-management' => 'Social media management',
            'social-media-advertising' => 'Social media advertising', 'search-engine-optimization' => 'Search engine optimization',
            'paid-advertising' => 'Paid advertising', 'campaign-development' => 'Campaign development',
        ]],
    ];
}

function dan_service_detail_url(string $path): string
{
    $page = get_page_by_path($path);
    if (!$page || $page->post_status !== 'publish') {
        return '';
    }
    if (!$page->post_password && dan_catalogue_context($page)) {
        return get_permalink($page);
    }
    $copy = trim(wp_strip_all_tags($page->post_content));
    $placeholder = 'We combine thoughtful strategy, creative direction and technical execution to build digital experiences tailored to your goals.';
    return ($copy !== '' && $copy !== $placeholder) ? get_permalink($page) : '';
}

function dan_service_url(string $slug): string
{
    $base = dan_page_url('services');
    return dan_service_detail_url('services/' . $slug) ?: dan_service_detail_url($slug) ?: ($base ? $base . '#service-' . $slug : home_url('/#service-' . $slug));
}

function dan_subservice_url(string $parent, string $key, string $configured): string
{
    if (!$configured && isset(dan_premium_services()[$parent], dan_services_data()[$parent][2][$key])) {
        return dan_service_url($parent) . '#' . $key;
    }
    return $configured ?: dan_service_detail_url('services/' . $parent . '/' . $key)
        ?: dan_service_detail_url($parent . '/' . $key) ?: dan_service_detail_url($key);
}

function dan_services_fields(): array
{
    return [
        'hero_first' => ['Hero first line', 'Everything'],
        'hero_second' => ['Hero second line', 'Connected.'],
        'intro' => ['Hero supporting copy', 'Five creative disciplines. One extraordinary digital ecosystem.'],
        'disciplines' => ['Hero caption', 'Design. Technology. Creativity. Growth.'],
        'cta_first' => ['Closing first line', 'Your next big idea'],
        'cta_second' => ['Closing second line', 'Starts here.'],
        'cta_label' => ['Closing link label', 'Start a Project'],
    ];
}

function dan_services_copy(string $key): string
{
    $fields = dan_services_fields();
    return (string) get_theme_mod('dan_services_' . $key, $fields[$key][1]);
}

add_action('customize_register', static function ($customize): void {
    $customize->add_section('dan_services', ['title' => 'Services / Everything Connected']);
    $text = static function (string $key, string $label, string $default, string $type = 'text') use ($customize): void {
        $id = 'dan_services_' . $key;
        $sanitize = ['url' => 'esc_url_raw', 'textarea' => 'sanitize_textarea_field'][$type] ?? 'sanitize_text_field';
        $customize->add_setting($id, ['default' => $default, 'sanitize_callback' => $sanitize]);
        $customize->add_control($id, ['section' => 'dan_services', 'label' => $label, 'type' => $type]);
    };
    $image = static function (string $key, string $label) use ($customize): void {
        $id = 'dan_services_' . $key;
        $customize->add_setting($id, ['sanitize_callback' => 'absint']);
        $customize->add_control(new WP_Customize_Media_Control($customize, $id, [
            'section' => 'dan_services', 'label' => $label, 'mime_type' => 'image',
        ]));
    };
    foreach (dan_services_fields() as $key => [$label, $default]) {
        $text($key, $label, $default);
    }
    $image('hero_image', 'Hero artwork');
    $text('cta_url', 'Closing CTA destination', '', 'url');
    foreach (dan_services_data() as $slug => [$headline, , $subs]) {
        $title = dan_creative_worlds()[$slug][0];
        $text($slug . '_title', $title . ' / Name', $title);
        $text($slug . '_headline', $title . ' / Headline', $headline);
        $text($slug . '_description', $title . ' / Description', '', 'textarea');
        $text($slug . '_video', $title . ' / MP4 or WebM URL', '', 'url');
        $image($slug . '_image', $title . ' / Artwork');
        foreach ($subs as $key => $label) {
            $text($key . '_link', $label . ' / Destination', '', 'url');
        }
    }
});
