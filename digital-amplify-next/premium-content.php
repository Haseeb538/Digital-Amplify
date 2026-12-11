<?php
defined('ABSPATH') || exit;

function dan_premium_services(): array
{
    return [
        'creative-digital-experiences' => [
            'headline' => 'Beyond the Screen.', 'short' => 'Immersive experiences built around participation.',
            'intro' => 'Make a story something people can explore. We design digital experiences around the choices your audience makes and the places they encounter your brand.',
            'art' => 'experience-installations', 'alt' => 'Projected digital forms in a blue exhibition space',
            'overview' => 'A digital experience has to work in context. We prototype the moment people arrive, the choices they can make, and the feedback that tells them what happened. Each input has a clear alternative on devices that need it.',
            'case' => 'Vanta Form', 'demonstration' => 'Explore the same concept through three views.',
            'process' => ['Define the interaction and its setting', 'Prototype the story and input states', 'Test legibility, motion and device support'],
        ],
        'web-design-development' => [
            'headline' => 'Built to Perform.', 'short' => 'Digital platforms designed for the way people use them.',
            'intro' => 'Bring design, content and development together in a website your team can run. From WordPress to Shopify and custom builds, every decision starts with how people use the site.',
            'art' => 'premium-responsive-devices', 'alt' => 'Desktop, laptop, tablet and smartphone presenting the same responsive architecture site',
            'overview' => 'We design key journeys first, then build reusable components around your content and commerce needs. Findability, accessible controls and editor workflows are part of the build from the start.',
            'case' => 'Vanta Form', 'demonstration' => 'Change the viewport to see a layout reflow.',
            'process' => ['Audit journeys and publishing needs', 'Prototype content and responsive layouts', 'Build, test and hand over the site'],
        ],
        'branding-identity' => [
            'headline' => 'Make Your Brand Unforgettable.', 'short' => 'Recognisable identities that hold together across channels.',
            'intro' => 'Give your brand a clear point of view and the visual tools to express it. We develop identity systems that retain their character on a shelf, a social feed or the smallest screen.',
            'art' => 'premium-still-form', 'alt' => 'Still Form concept identity across packaging, printed stationery and a social feed',
            'overview' => 'A practical identity stays distinctive across the places people encounter it. We test typography, marks and art direction on real formats before agreeing guidelines and preparing production files.',
            'case' => 'Serein', 'demonstration' => 'See an identity applied to packaging and digital formats.',
            'process' => ['Clarify the audience and positioning', 'Compare visual directions on real applications', 'Deliver the system, assets and guidelines'],
        ],
        '3d-motion' => [
            'headline' => 'Imagination in Motion.', 'short' => 'Three-dimensional imagery, product films and interactive motion.',
            'intro' => 'Make a product easier to understand or give an idea a physical presence. We shape form, material and movement around the details your audience needs to see.',
            'art' => 'editorial-meridian', 'alt' => 'Orange headphone concept photographed against textured volcanic rock',
            'overview' => 'We identify the feature or story to communicate, then choose the right combination of still imagery, motion and real-time interaction. Reviewable studies help you make decisions before final production.',
            'case' => 'Meridian', 'demonstration' => 'Rotate the sculpture and compare surface materials.',
            'process' => ['Set the story beats or product views', 'Review material, timing and camera studies', 'Optimise assets for their delivery format'],
        ],
        'growth-marketing' => [
            'headline' => 'Creativity That Drives Growth.', 'short' => 'Coordinated campaign strategies with a clear purpose.',
            'intro' => 'Give every channel a role, every campaign a clear action and your team a practical way to evaluate its work.',
            'art' => 'editorial-offgrid', 'alt' => 'Offgrid concept campaign with orange outerwear in a rocky landscape',
            'overview' => 'We work from your business goals, audience and available data. We prioritise actions you can measure, agree reporting and adapt creative based on what the evidence supports.',
            'case' => 'Offgrid', 'demonstration' => 'Map acquisition, landing pages and measurement in an illustrative campaign.',
            'process' => ['Confirm goals, audience and baseline', 'Plan channels, creative and measurement', 'Review evidence and refine the next cycle'],
        ],
    ];
}

function dan_premium_portfolio_page(): ?WP_Post
{
    foreach (['portfolio', 'work'] as $slug) {
        $page = get_page_by_path($slug);
        if ($page instanceof WP_Post && $page->post_status === 'publish' && !$page->post_password) {
            return $page;
        }
    }
    return null;
}

function dan_is_premium_portfolio(): bool
{
    $page = dan_premium_portfolio_page();
    return $page && is_page($page->ID);
}

function dan_premium_media(string $asset, string $alt, bool $eager = false): void
{
    $path = 'assets/media/' . $asset . '.webp';
    $small = 'assets/media/' . $asset . '-480.webp';
    [$width, $height] = getimagesize(get_theme_file_path($path));
    $srcset = is_file(get_theme_file_path($small)) ? get_theme_file_uri($small) . ' 480w, ' . get_theme_file_uri($path) . ' ' . $width . 'w' : '';
    printf('<img src="%s" %s width="%d" height="%d" alt="%s" loading="%s" decoding="async">',
        esc_url(get_theme_file_uri($path)),
        $srcset ? 'srcset="' . esc_attr($srcset) . '" sizes="(max-width: 760px) 92vw, 600px"' : '',
        $width, $height, esc_attr($alt), $eager ? 'eager' : 'lazy');
}

add_action('customize_register', static function (WP_Customize_Manager $customizer): void {
    $customizer->add_section('dan_premium_portfolio', ['title' => 'Portfolio page']);
    foreach (['headline' => 'Portfolio headline', 'intro' => 'Portfolio supporting copy', 'cta' => 'Portfolio CTA headline'] as $key => $label) {
        $id = 'dan_portfolio_' . $key;
        $customizer->add_setting($id, ['sanitize_callback' => 'sanitize_text_field']);
        $customizer->add_control($id, ['section' => 'dan_premium_portfolio', 'label' => $label]);
    }
});

add_filter('wp_robots', static function (array $robots): array {
    $page = dan_current_catalogue_page();
    if ($page && !isset(dan_premium_services()[$page->post_name])) {
        $robots['noindex'] = true;
    }
    return $robots;
});
add_filter('wp_sitemaps_posts_query_args', static function (array $args, string $type): array {
    if ($type === 'page') {
        $excluded = $args['post__not_in'] ?? [];
        foreach (dan_services_data() as $parent => [, , $children]) {
            foreach ($children as $slug => $label) {
                $page = dan_catalogue_page($slug, $parent);
                if ($page) {
                    $excluded[] = $page->ID;
                }
            }
        }
        $args['post__not_in'] = array_unique($excluded);
    }
    return $args;
}, 10, 2);

