<?php
defined('ABSPATH') || exit;

function dan_install_service_pages(bool $reference_only = false): array
{
    $hub = get_page_by_path('services');
    if (!$hub) {
        $id = wp_insert_post(['post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Services', 'post_name' => 'services'], true);
        if (is_wp_error($id)) {
            return [$id->get_error_message()];
        }
        $hub = get_post($id);
    }
    $errors = [];
    $upsert = static function (string $slug, string $title, int $parent_id, string $parent = '') use (&$errors): int {
        $page = dan_catalogue_page($slug, $parent);
        if ($page && ($page->post_status === 'trash' || $page->post_password || $page->post_status !== 'publish')) {
            $errors[] = 'Review the existing non-public record for ' . $slug . ' before publishing it.';
            return 0;
        }
        if ($page && $page->post_parent === $parent_id) {
            return $page->ID;
        }
        $value = $page ? wp_update_post(['ID' => $page->ID, 'post_parent' => $parent_id], true)
            : wp_insert_post(['post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_name' => $slug, 'post_parent' => $parent_id], true);
        if (is_wp_error($value)) {
            $errors[] = $slug . ': ' . $value->get_error_message();
            return 0;
        }
        return (int) $value;
    };
    foreach (dan_services_data() as $parent => [, , $children]) {
        if ($reference_only && $parent !== 'web-design-development') { continue; }
        $id = $upsert($parent, dan_creative_worlds()[$parent][0], $hub->ID);
        if (!$id) {
            continue;
        }

    }
    return $reference_only ? $errors : array_merge($errors, dan_sync_catalogue_menu($hub));
}

add_action('admin_menu', static function (): void {
    add_management_page('Service catalogue', 'Service catalogue', 'manage_options', 'dan-service-catalogue', static function (): void {
        echo '<div class="wrap"><h1>Service catalogue</h1><p>Install the five service category pages and organise the Primary menu. Existing capability records and editor content are preserved.</p>';
        if (isset($_POST['dan_install_services'])) {
            check_admin_referer('dan_install_services');
            $errors = dan_install_service_pages();
            foreach ($errors as $error) {
                echo '<p>' . esc_html($error) . '</p>';
            }
            if (!$errors) {
                echo '<p>Service catalogue is ready.</p>';
            }
        }
        echo '<form method="post">';
        wp_nonce_field('dan_install_services');
        submit_button('Install or reconcile service pages', 'primary', 'dan_install_services');
        echo '</form></div>';
    });
});


function dan_sync_catalogue_menu(WP_Post $hub): array
{
    $menu = (int) (get_nav_menu_locations()['primary'] ?? 0);
    if (!$menu) {
        return [];
    }
    $items = wp_get_nav_menu_items($menu) ?: [];
    $errors = [];
    $by_page = [];
    $home_items = [];
    $work_item = null;
    $work = get_page_by_path('work');
    foreach ($items as $item) {
        if ($item->object === 'page') {
            $by_page[(int) $item->object_id] ??= $item;
        }
        if ((string) $item->menu_item_parent !== '0') {
            continue;
        }
        $label = strtolower(trim(wp_strip_all_tags($item->title)));
        if ($label === 'home' || untrailingslashit($item->url) === untrailingslashit(home_url('/'))
            || ($item->object === 'page' && (int) $item->object_id === (int) get_option('page_on_front'))) {
            $home_items[] = $item;
        } elseif ($label === 'work' || ($work && $item->object === 'page' && (int) $item->object_id === $work->ID)) {
            $work_item ??= $item;
        }
    }
    $home_item = $home_items[0] ?? $work_item;
    $updated = wp_update_nav_menu_item($menu, $home_item ? $home_item->ID : 0, [
        'menu-item-type' => 'custom', 'menu-item-object' => 'custom', 'menu-item-title' => 'Home',
        'menu-item-url' => home_url('/'), 'menu-item-status' => 'publish',
        'menu-item-position' => $home_item ? (int) $home_item->menu_order : 1,
    ]);
    if (is_wp_error($updated)) {
        $errors[] = $updated->get_error_message();
    } else {
        foreach (array_merge(array_slice($home_items, 1), $work_item && $home_item !== $work_item ? [$work_item] : []) as $duplicate) {
            wp_delete_post($duplicate->ID, true);
        }
    }
    $ensure = static function (WP_Post $page, int $parent) use ($menu, $by_page, &$errors): int {
        $item = $by_page[$page->ID] ?? null;
        if ($item && (int) $item->menu_item_parent === $parent) {
            return $item->ID;
        }
        $entry = wp_update_nav_menu_item($menu, $item ? $item->ID : 0, [
            'menu-item-type' => 'post_type', 'menu-item-object' => 'page', 'menu-item-object-id' => $page->ID,
            'menu-item-parent-id' => $parent, 'menu-item-status' => 'publish',
        ]);
        if (is_wp_error($entry)) {
            $errors[] = $entry->get_error_message();
            return 0;
        }
        return (int) $entry;
    };
    $hub_item = $ensure($hub, 0);
    if (!$hub_item) {
        return $errors;
    }
    foreach (dan_services_data() as $slug => [, , $children]) {
        $page = dan_catalogue_page($slug);
        if (!$page || $page->post_status !== 'publish') {
            continue;
        }
        $parent = $ensure($page, $hub_item);
        if (!$parent) {
            continue;
        }

    }
    return $errors;
}

