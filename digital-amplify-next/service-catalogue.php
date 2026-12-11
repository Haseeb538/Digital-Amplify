<?php
defined('ABSPATH') || exit;

function dan_catalogue_defaults(): array
{
    static $data;
    return $data ??= json_decode(file_get_contents(__DIR__ . '/assets/service-catalogue.json'), true, 512, JSON_THROW_ON_ERROR);
}

function dan_catalogue_page(string $slug, string $parent = ''): ?WP_Post
{
    $paths = $parent ? ['services/' . $parent . '/' . $slug, $parent . '/' . $slug, $slug]
        : ['services/' . $slug, $slug];
    foreach ($paths as $path) {
        $page = get_page_by_path($path);
        if ($page instanceof WP_Post && $page->post_type === 'page') {
            return $page;
        }
    }
    return null;
}

function dan_catalogue_context(?WP_Post $page): array
{
    if (!$page || $page->post_type !== 'page' || !isset(dan_catalogue_defaults()[$page->post_name])) {
        return [];
    }
    foreach (dan_services_data() as $parent => [, , $children]) {
        if ($page->post_name === $parent || isset($children[$page->post_name])) {
            $category = $page->post_name === $parent;
            $record = dan_catalogue_page($page->post_name, $category ? '' : $parent);
            if ($record && $record->ID === $page->ID) {
                return [$parent, $category, $children];
            }
        }
    }
    return [];
}

function dan_current_catalogue_page(): ?WP_Post
{
    $page = get_queried_object();
    return is_page() && $page instanceof WP_Post && dan_catalogue_context($page) ? $page : null;
}

function dan_catalogue_copy(WP_Post $page): array
{
    $data = dan_catalogue_defaults()[$page->post_name];
    [$parent] = dan_catalogue_context($page);
    $premium = dan_premium_services()[$page->post_name] ?? null;
    $data['faq'] = [
        'Who is ' . $page->post_title . ' for? | This service is suited to ' . strtolower(implode(', ', $data['audience'])) . '. We use the first conversation to check which needs fit the scope.',
        'What can we expect to receive? | Typical outcomes include ' . strtolower(implode(', ', $data['benefits'])) . '. The proposal specifies the agreed deliverables.',
        'Where does the work begin? | The first step is to ' . strtolower(rtrim($data['process'][0], '.')) . '. Share any existing materials and constraints at that point.',
        'Which tools might the project use? | We can work with ' . implode(', ', $data['technologies']) . ', depending on the project and your existing setup.',
        'How is the scope agreed? | We review ' . strtolower(implode(', ', $data['capabilities'])) . ' against your priorities, then agree milestones, review points and responsibilities.',
    ];
    array_splice($data['faq'], 2, 0, [$data['faq_specific']]);
    $data['overview'] = $data['description'] . ' We work with ' . strtolower(implode(', ', $data['audience'])) . ' and begin by making the project requirements explicit.';
    $data['cta'] = 'Let’s talk about ' . strtolower($page->post_title) . '.';
    if ($premium) {
        $data['headline'] = $premium['headline'];
        $data['description'] = $premium['intro'];
        $data['overview'] = $premium['overview'];
        $data['process'] = $premium['process'];
    }
    $data['meta'] = $data['description'];
    return array_replace($data, (array) get_post_meta($page->ID, '_dan_service_copy', true), ['parent' => $parent]);
}

function dan_catalogue_fields(): array
{
    return [
        'headline' => 'Hero headline', 'description' => 'Hero description', 'overview' => 'Overview',
        'capabilities' => 'Capabilities', 'benefits' => 'Benefits', 'process' => 'Process steps',
        'technologies' => 'Technologies', 'faq' => 'FAQs (question | answer)',
        'projects' => 'Related Portfolio Project IDs (one per line)', 'related' => 'Related service slugs (one per line)',
        'cta' => 'Inquiry headline', 'meta' => 'Meta description',
    ];
}

add_action('add_meta_boxes_page', static function (WP_Post $post): void {
    if (!dan_catalogue_context($post)) {
        return;
    }
    add_meta_box('dan-service-copy', 'Service page content', static function (WP_Post $page): void {
        $data = dan_catalogue_copy($page);
        wp_nonce_field('dan_service_copy', 'dan_service_nonce');
        echo '<p>Set the featured image for custom hero and showcase art. Use one entry per line in list fields. Clear an override to restore the theme default.</p>';
        foreach (dan_catalogue_fields() as $key => $label) {
            $value = $data[$key] ?? '';
            $value = is_array($value) ? implode("\n", $value) : $value;
            printf('<p><label for="dan-service-%1$s"><strong>%2$s</strong></label><br><textarea class="widefat" id="dan-service-%1$s" name="dan_service[%1$s]" rows="3">%3$s</textarea></p>',
                esc_attr($key), esc_html($label), esc_textarea($value));
        }
    }, 'page');
});

add_action('save_post_page', static function (int $id, WP_Post $page): void {
    if (wp_is_post_revision($id) || wp_is_post_autosave($id) || !current_user_can('edit_post', $id)
        || !isset($_POST['dan_service_nonce']) || !is_string($_POST['dan_service_nonce'])
        || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dan_service_nonce'])), 'dan_service_copy')
        || !dan_catalogue_context($page)) {
        return;
    }
    $input = isset($_POST['dan_service']) && is_array($_POST['dan_service']) ? wp_unslash($_POST['dan_service']) : [];
    $result = [];
    foreach (dan_catalogue_fields() as $key => $label) {
        $value = isset($input[$key]) && is_string($input[$key]) ? sanitize_textarea_field($input[$key]) : '';
        if ($value === '') {
            continue;
        }
        $list = in_array($key, ['capabilities', 'benefits', 'process', 'technologies', 'faq', 'projects', 'related'], true);
        $lines = array_values(array_filter(array_map('trim', explode("\n", $value)), 'strlen'));
        if ($key === 'faq') {
            $lines = array_values(array_filter($lines, static function (string $line): bool {
                $parts = array_map('trim', explode('|', $line, 2));
                return count($parts) === 2 && $parts[0] !== '' && $parts[1] !== '';
            }));
            if (count($lines) < 5) {
                continue;
            }
            $lines = array_slice($lines, 0, 8);
        }
        $result[$key] = $list ? $lines : $value;
    }
    update_post_meta($id, '_dan_service_copy', $result);
}, 10, 2);

function dan_catalogue_lab(): bool
{
    return is_page('creative-digital-experiences') && isset($_GET['experience_lab']) && $_GET['experience_lab'] === '1';
}

add_filter('template_include', static function (string $template): string {
    if (dan_is_premium_portfolio()) {
        return get_theme_file_path('page-portfolio.php');
    }
    $page = dan_current_catalogue_page();
    if (!$page || dan_catalogue_lab()) {
        return $template;
    }
    return get_theme_file_path(isset(dan_premium_services()[$page->post_name]) ? 'page-premium-service.php' : 'page-service-detail.php');
});

add_action('wp_head', static function (): void {
    $page = dan_current_catalogue_page();
    if ($page && !defined('WPSEO_VERSION') && !defined('RANK_MATH_VERSION')) {
        printf("<meta name=\"description\" content=\"%s\">\n", esc_attr(dan_catalogue_copy($page)['meta']));
    }
}, 2);


require_once __DIR__ . '/service-routes.php';

add_action('wp_enqueue_scripts', static function (): void {
    if (!is_front_page() || !isset($_GET['inquiry_service']) || !is_string($_GET['inquiry_service'])) {
        return;
    }
    $slug = sanitize_key(wp_unslash($_GET['inquiry_service']));
    if (!isset(dan_creative_worlds()[$slug])) {
        return;
    }
    $value = wp_json_encode($slug, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
    wp_add_inline_script('dan-ui', '(function(){const value=' . $value . ';document.querySelectorAll("#project-services input[type=checkbox]").forEach(function(input){if(input.value===value)input.checked=true;});})();', 'after');
}, 15);

