<?php
defined('ABSPATH') || exit;

add_action('init', static function (): void {
    register_post_type('dan_work', [
        'labels' => ['name' => 'Portfolio Projects', 'singular_name' => 'Portfolio Project', 'add_new_item' => 'Add Portfolio Project'],
        'public' => true,
        'show_in_rest' => true,
        'has_archive' => false,
        'rewrite' => false,
        'menu_icon' => 'dashicons-portfolio',
        'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'revisions', 'page-attributes'],
    ]);
    register_post_type('dan_testimonial', [
        'labels' => ['name' => 'Client Stories', 'singular_name' => 'Client Story', 'add_new_item' => 'Add Client Story'],
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => true,
        'menu_icon' => 'dashicons-format-quote',
        'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'revisions', 'page-attributes'],
    ]);
});

add_action('add_meta_boxes_dan_work', static function (): void {
    add_meta_box('dan_work_preview', 'Exhibition details', static function ($post): void {
        wp_nonce_field('dan_work_preview', 'dan_work_preview_nonce');
        ?>
        <p><label for="dan_work_category">Discipline or project type</label></p>
        <input id="dan_work_category" class="widefat" name="dan_work_category"
            value="<?php echo esc_attr(get_post_meta($post->ID, '_dan_work_category', true)); ?>">
        <p><label for="dan_work_video">Optional MP4 or WebM preview URL</label></p>
        <input id="dan_work_video" class="widefat" type="url" name="dan_work_video"
            value="<?php echo esc_attr(get_post_meta($post->ID, '_dan_work_video', true)); ?>">
        <p><label><input type="checkbox" name="dan_work_concept" value="1"
            <?php checked(get_post_meta($post->ID, '_dan_work_concept', true), '1'); ?>> Concept study</label></p>
        <?php
    }, 'dan_work', 'side');
});

add_action('save_post_dan_work', static function (int $post_id): void {
    $nonce = isset($_POST['dan_work_preview_nonce']) && is_string($_POST['dan_work_preview_nonce'])
        ? sanitize_text_field(wp_unslash($_POST['dan_work_preview_nonce'])) : '';
    if (!$nonce || !wp_verify_nonce($nonce, 'dan_work_preview') || wp_is_post_autosave($post_id)
        || wp_is_post_revision($post_id) || !current_user_can('edit_post', $post_id)) {
        return;
    }
    foreach (['category' => 'sanitize_text_field', 'video' => 'esc_url_raw'] as $field => $sanitize) {
        $raw = $_POST['dan_work_' . $field] ?? '';
        update_post_meta($post_id, '_dan_work_' . $field, is_string($raw) ? $sanitize(wp_unslash($raw)) : '');
    }
    update_post_meta($post_id, '_dan_work_concept', !empty($_POST['dan_work_concept']) ? '1' : '0');
});

function dan_editorial_projects(): array
{
    $query = get_posts([
        'post_type' => 'dan_work',
        'post_status' => 'publish',
        'numberposts' => -1,
        'orderby' => ['menu_order' => 'ASC', 'date' => 'DESC'],
    ]);
    if ($query) {
        return array_map(static function (WP_Post $post): array {
            $path = wp_parse_url((string) get_post_meta($post->ID, '_dan_work_video', true), PHP_URL_PATH) ?: '';
            return [
                'id' => 'work-' . $post->ID,
                'title' => get_the_title($post),
                'type' => get_post_meta($post->ID, '_dan_work_category', true),
                'summary' => wp_strip_all_tags(get_the_excerpt($post)),
                'image' => get_post_thumbnail_id($post),
                'video' => preg_match('/\.(mp4|webm)$/i', $path) ? get_post_meta($post->ID, '_dan_work_video', true) : '',
                'concept' => get_post_meta($post->ID, '_dan_work_concept', true) === '1',
                'link' => get_permalink($post),
            ];
        }, $query);
    }
    $concepts = [
        'serein' => ['Serein', 'Luxury Branding & Identity', 'A fragrance identity built around quiet materials, amber light and the ritual of unboxing. The concept pairs a sculptural vessel with a restrained packaging system.'],
        'meridian' => ['Meridian', 'Product Visualization & Motion', 'A product film direction for a sculptural pair of headphones. Orange hardware and volcanic textures define the study in material, silhouette and light.'],
        'offgrid' => ['Offgrid', 'E-commerce & Digital Campaign', 'A campaign and commerce concept for technical outerwear. The work explores how an exposed landscape and a single high-visibility garment can anchor a digital launch.'],
    ];
    $projects = [];
    foreach ($concepts as $slug => [$title, $type, $summary]) {
        $projects[] = [
            'id' => 'work-' . $slug,
            'title' => $title, 'type' => $type, 'summary' => $summary, 'concept' => true,
            'image' => 'editorial-' . $slug, 'video' => '', 'link' => '',
        ];
    }
    return $projects;
}

function dan_editorial_stages(): array
{
    $defaults = [
        'discover' => ['Discover', 'We listen, research and define what needs to change. The right questions shape everything that follows.', 'editorial-studio'],
        'strategy' => ['Strategy', 'We turn insight into a direction, with a clear audience, point of view and purpose for every decision.', 'creative-chamber'],
        'design' => ['Design', 'We make the direction tangible through art direction, identity, interface design and early motion studies.', 'editorial-serein'],
        'develop' => ['Develop', 'We build the experience, bringing the visual system, interaction and content together across devices.', 'editorial-meridian'],
        'launch' => ['Launch', 'We refine the details, test the experience and prepare it to meet the people it was designed for.', 'editorial-offgrid'],
    ];
    $stages = [];
    foreach ($defaults as $key => [$title, $copy, $image]) {
        $stages[] = [
            'title' => get_theme_mod('dan_process_' . $key . '_title', $title),
            'copy' => get_theme_mod('dan_process_' . $key . '_copy', $copy),
            'image' => (int) get_theme_mod('dan_process_' . $key . '_image') ?: $image,
        ];
    }
    return $stages;
}

function dan_editorial_image($image, string $class = '', string $sizes = '(max-width: 700px) 92vw, 75vw'): void
{
    if (!$image) {
        return;
    }
    if (is_int($image)) {
        echo wp_get_attachment_image($image, 'large', false, ['class' => $class, 'loading' => 'lazy', 'decoding' => 'async', 'sizes' => $sizes]);
        return;
    }
    $url = get_theme_file_uri('assets/media/' . $image . '.webp');
    $small = get_theme_file_path('assets/media/' . $image . '-480.webp');
    $size = getimagesize(get_theme_file_path('assets/media/' . $image . '.webp'));
    if (!$size) {
        return;
    }
    $srcset = is_file($small)
        ? get_theme_file_uri('assets/media/' . $image . '-480.webp') . ' 480w, ' . $url . ' ' . $size[0] . 'w'
        : $url . ' ' . $size[0] . 'w';
    ?>
    <img class="<?php echo esc_attr($class); ?>" src="<?php echo esc_url($url); ?>"
        srcset="<?php echo esc_attr($srcset); ?>" sizes="<?php echo esc_attr($sizes); ?>"
        width="<?php echo esc_attr((string) $size[0]); ?>" height="<?php echo esc_attr((string) $size[1]); ?>"
        alt="" loading="lazy" decoding="async">
    <?php
}

function dan_contact_email(): string
{
    return sanitize_email((string) get_theme_mod('dan_contact_email'));
}

function dan_social_links(): array
{
    $result = [];
    foreach (['Instagram', 'LinkedIn', 'Behance', 'Vimeo'] as $label) {
        $url = esc_url_raw((string) get_theme_mod('dan_social_' . strtolower($label)), ['https', 'http']);
        if ($url) {
            $result[$label] = $url;
        }
    }
    return $result;
}

add_action('customize_register', static function ($customize): void {
    $customize->add_section('dan_editorial', ['title' => 'Editorial homepage']);
    $customize->add_section('dan_contact', ['title' => 'Contact and social links']);
    $editorial = [
        'studio_copy' => ['Studio introduction', 'textarea', 'sanitize_textarea_field'],
        'studio_image' => ['Studio image', 'image', 'absint'],
        'studio_url' => ['About page URL', 'url', 'esc_url_raw'],
    ];
    foreach (dan_creative_worlds() as $slug => [$title]) {
        $editorial['service_' . $slug] = [$title . ' description', 'textarea', 'sanitize_textarea_field'];
    }
    foreach (['discover' => 'Discover', 'strategy' => 'Strategy', 'design' => 'Design', 'develop' => 'Develop', 'launch' => 'Launch'] as $key => $title) {
        $editorial['process_' . $key . '_title'] = [$title . ' stage title', 'text', 'sanitize_text_field'];
        $editorial['process_' . $key . '_copy'] = [$title . ' stage description', 'textarea', 'sanitize_textarea_field'];
        $editorial['process_' . $key . '_image'] = [$title . ' stage image', 'image', 'absint'];
    }
    $contact = [
        'contact_email' => ['Public contact email', 'email', 'sanitize_email'],
        'contact_phone' => ['Public contact phone', 'text', 'sanitize_text_field'],
        'inquiry_recipient' => ['Inquiry recipient email', 'email', 'sanitize_email'],
        'inquiry_enabled' => ['Enable email inquiries after testing delivery', 'checkbox', 'rest_sanitize_boolean'],
    ];
    foreach (['Instagram', 'LinkedIn', 'Behance', 'Vimeo'] as $name) {
        $contact['social_' . strtolower($name)] = [$name . ' URL', 'url', 'esc_url_raw'];
    }
    foreach (['dan_editorial' => $editorial, 'dan_contact' => $contact] as $section => $fields) {
        foreach ($fields as $key => [$label, $type, $sanitize]) {
            $id = 'dan_' . $key;
            $customize->add_setting($id, ['sanitize_callback' => $sanitize]);
            if ($type === 'image') {
                $customize->add_control(new WP_Customize_Media_Control($customize, $id, [
                    'section' => $section, 'label' => $label, 'mime_type' => 'image',
                ]));
            } else {
                $customize->add_control($id, ['section' => $section, 'label' => $label, 'type' => $type]);
            }
        }
    }
});
