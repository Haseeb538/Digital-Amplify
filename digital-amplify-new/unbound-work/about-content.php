<?php
defined('ABSPATH') || exit;

function dan_is_about(): bool
{
    return is_page('studio') || is_page_template('page-about.php');
}

function dan_about_fields(): array
{
    return [
        'intro' => ['Hero introduction', 'We are an independent creative studio where design, technology and imagination come together.'],
        'story' => ['Story introduction', 'We bring strategy, design and technology together to make digital experiences with a point of view. Each discipline informs the others, from the first question to the final interaction.'],
        'design' => ['Design principle', 'Design gives an idea its shape. We use visual systems, language and interaction to make an experience clear and memorable.'],
        'technology' => ['Technology principle', 'Technology makes the idea tangible. We build with the medium in mind, from an accessible website to an immersive real-time scene.'],
        'imagination' => ['Imagination principle', 'Imagination makes room for a different answer. We use experiments and early prototypes to see what the brief could become.'],
        'mission' => ['Mission', 'To create meaningful digital experiences that help ambitious brands stand apart.'],
        'vision' => ['Vision', 'To continuously explore the possibilities of design, technology and creative innovation.'],
        'curiosity' => ['Curiosity', 'Ask better questions before choosing an answer. Understand the audience, the context and what needs to change.'],
        'collaboration' => ['Collaboration', 'Bring strategy, design and development into the same conversation early. Share decisions and build a common direction.'],
        'experimentation' => ['Experimentation', 'Make ideas tangible quickly. Prototype in the medium where the work will live and refine what feels right.'],
        'execution' => ['Execution', 'Carry the creative intent into the details. Build, test and refine the experience across devices.'],
    ];
}

function dan_about_copy(string $name): string
{
    $fields = dan_about_fields();
    return (string) get_theme_mod('dan_about_' . $name, $fields[$name][1]);
}

add_action('customize_register', static function ($customize): void {
    $customize->add_section('dan_about', ['title' => 'About Digital Amplify']);
    foreach (dan_about_fields() as $name => [$label, $default]) {
        $id = 'dan_about_' . $name;
        $customize->add_setting($id, ['default' => $default, 'sanitize_callback' => 'sanitize_textarea_field']);
        $customize->add_control($id, ['section' => 'dan_about', 'label' => $label, 'type' => 'textarea']);
    }
    foreach (['story_image' => 'Story image', 'purpose_image' => 'Mission and vision image', 'culture_image' => 'Team and culture image', 'curiosity_image' => 'Curiosity image', 'collaboration_image' => 'Collaboration image', 'experimentation_image' => 'Experimentation image', 'execution_image' => 'Execution image'] as $key => $label) {
        $id = 'dan_about_' . $key;
        $customize->add_setting($id, ['sanitize_callback' => 'absint']);
        $customize->add_control(new WP_Customize_Media_Control($customize, $id, [
            'section' => 'dan_about', 'label' => $label, 'mime_type' => 'image',
        ]));
    }
});

add_action('init', static function (): void {
    register_post_type('dan_team', [
        'labels' => ['name' => 'Team Profiles', 'singular_name' => 'Team Profile', 'add_new_item' => 'Add Team Profile'],
        'public' => false, 'show_ui' => true, 'show_in_rest' => true,
        'menu_icon' => 'dashicons-groups',
        'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'revisions'],
    ]);
});

add_action('add_meta_boxes_dan_team', static function (): void {
    add_meta_box('dan_team_links', 'Social links', static function (WP_Post $post): void {
        wp_nonce_field('dan_team_links', 'dan_team_nonce');
        foreach (['linkedin' => 'LinkedIn', 'instagram' => 'Instagram', 'website' => 'Website'] as $key => $label) {
            $field = 'dan_team_' . $key;
            ?>
            <p><label for="<?php echo esc_attr($field); ?>"><?php echo esc_html($label); ?></label>
            <input type="url" class="widefat" id="<?php echo esc_attr($field); ?>" name="<?php echo esc_attr($field); ?>"
                value="<?php echo esc_attr(get_post_meta($post->ID, '_' . $field, true)); ?>"></p>
            <?php
        }
    }, 'dan_team', 'side');
});

add_action('save_post_dan_team', static function (int $id): void {
    $nonce = $_POST['dan_team_nonce'] ?? '';
    if (!is_string($nonce) || !wp_verify_nonce(sanitize_text_field(wp_unslash($nonce)), 'dan_team_links')
        || wp_is_post_autosave($id) || wp_is_post_revision($id) || !current_user_can('edit_post', $id)) {
        return;
    }
    foreach (['linkedin', 'instagram', 'website'] as $key) {
        $field = 'dan_team_' . $key;
        $value = $_POST[$field] ?? '';
        update_post_meta($id, '_' . $field, is_string($value) ? esc_url_raw(wp_unslash($value), ['http', 'https']) : '');
    }
});
