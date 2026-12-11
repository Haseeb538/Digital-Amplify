<?php
defined('ABSPATH') || exit;

function dan_add_primary_page(int $menu, WP_Post $page, string $label = ''): void
{
    if ($page->post_status !== 'publish' || $page->post_type !== 'page' || $page->post_password) {
        return;
    }
    $url = untrailingslashit(get_permalink($page));
    foreach (wp_get_nav_menu_items($menu) ?: [] as $item) {
        if (($item->object === 'page' && (int) $item->object_id === $page->ID)
            || untrailingslashit($item->url) === $url) {
            return;
        }
    }
    wp_update_nav_menu_item($menu, 0, [
        'menu-item-object-id' => $page->ID,
        'menu-item-object' => 'page',
        'menu-item-type' => 'post_type',
        'menu-item-title' => $label,
        'menu-item-status' => 'publish',
    ]);
}

add_action('transition_post_status', static function (string $new, string $old, WP_Post $page): void {
    if ($new !== 'publish' || $old === 'publish' || $page->post_type !== 'page') {
        return;
    }
    $menu = (int) (get_nav_menu_locations()['primary'] ?? 0);
    if ($menu) {
        dan_add_primary_page($menu, $page);
    }
}, 10, 3);
