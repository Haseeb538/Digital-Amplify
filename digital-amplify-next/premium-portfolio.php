<?php
defined('ABSPATH') || exit;

function dan_premium_projects(): array
{
    $featured = dan_featured_project();
    $projects = [[
        'id' => 'vanta-form', 'title' => $featured['name'], 'type' => 'Web Design & Creative Experiences',
        'summary' => $featured['description'], 'image' => $featured['image'], 'url_image' => true,
        'video' => '', 'concept' => true, 'link' => home_url('/#project-details'),
        'group' => 'web-design-development',
    ]];
    foreach (dan_editorial_projects() as $item) {
        $type = strtolower($item['type']);
        $item['record'] = !$item['link'] ? 0 : url_to_postid($item['link']);
        $item['group'] = match (true) {
            str_contains($type, 'brand') || str_contains($type, 'identity') => 'branding-identity',
            str_contains($type, 'motion') || str_contains($type, '3d') || str_contains($type, 'visualization') => '3d-motion',
            str_contains($type, 'campaign') || str_contains($type, 'marketing') => 'growth-marketing',
            str_contains($type, 'web') || str_contains($type, 'commerce') => 'web-design-development',
            default => 'creative-digital-experiences',
        };
        $projects[] = $item;
    }
    return $projects;
}

function dan_premium_project_image(array $item, bool $eager = false): void
{
    if (!empty($item['url_image'])) {
        printf('<img src="%s" alt="%s" loading="%s" decoding="async">', esc_url($item['image']),
            esc_attr($item['title'] . ' website concept'), $eager ? 'eager' : 'lazy');
    } elseif (is_numeric($item['image']) && (int) $item['image']) {
        $id = (int) $item['image'];
        echo wp_get_attachment_image($id, 'large', false, [
            'loading' => $eager ? 'eager' : 'lazy',
            'alt' => get_post_meta($id, '_wp_attachment_image_alt', true) ?: $item['title'],
        ]);
    } elseif ($item['image']) {
        dan_premium_media($item['image'], $item['title'] . ' project artwork', $eager);
    }
}

