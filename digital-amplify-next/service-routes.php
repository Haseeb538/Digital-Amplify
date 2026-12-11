<?php
defined('ABSPATH') || exit;

/** Slug paths for the catalogue on Apache installations using plain permalinks. */
function dan_catalogue_path_mode(): bool
{
    return !get_option('permalink_structure') && (bool) get_option('dan_service_path_urls');
}

add_filter('page_link', static function (string $link, int $id): string {
    if (!dan_catalogue_path_mode()) {
        return $link;
    }
    $page = get_post($id);
    if ($page instanceof WP_Post && $page->post_status === 'publish' && !$page->post_password && dan_catalogue_context($page)) {
        return home_url('/index.php/' . get_page_uri($page) . '/');
    }
    return $link;
}, 10, 2);

function dan_catalogue_request_path(): string
{
    if (!dan_catalogue_path_mode()) {
        return '';
    }
    $request = wp_parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH);
    $prefix = wp_parse_url(home_url('/index.php/'), PHP_URL_PATH);
    if (!is_string($request) || !is_string($prefix) || !str_starts_with($request, $prefix)) {
        return '';
    }
    $path = trim(substr($request, strlen($prefix)), '/');
    return preg_match('~^services/[a-z0-9-]+(?:/[a-z0-9-]+)?$~D', $path) ? $path : '';
}

add_action('parse_request', static function (WP $request): void {
    $path = dan_catalogue_request_path();
    if ($path === '') {
        return;
    }
    $page = get_page_by_path($path);
    if (!$page instanceof WP_Post || $page->post_status !== 'publish' || $page->post_password || !dan_catalogue_context($page)) {
        $request->query_vars = ['error' => '404'];
        return;
    }
    $request->query_vars = ['page_id' => $page->ID];
    $request->request = $path;
});

add_filter('redirect_canonical', static function ($redirect) {
    return dan_catalogue_request_path() !== '' ? false : $redirect;
});

