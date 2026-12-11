<?php
defined('ABSPATH') || exit;
$page = dan_current_catalogue_page();
[$category, $is_category, $children] = dan_catalogue_context($page);
$data = dan_catalogue_copy($page);
$title = get_the_title($page);
$category_page = dan_catalogue_page($category);
$category_title = $category_page ? get_the_title($category_page) : dan_creative_worlds()[$category][0];
$project_url = get_theme_mod('dan_project_url') ?: (add_query_arg('inquiry_service', $category, home_url('/')) . '#project-inquiry');
$work_url = home_url('/#selected-work');
$art = get_theme_file_uri('assets/service-illustrations/' . $page->post_name . '.svg');
$showcase = get_theme_file_uri('assets/media/' . $data['art'] . '.webp');
$related = $data['related'] ?? array_keys($children);
$projects = array_filter(array_map('get_post', array_filter(array_map('absint', $data['projects'] ?? []))),
    static fn ($item) => $item && $item->post_type === 'dan_work' && $item->post_status === 'publish' && !$item->post_password);
if (!$projects && !isset($data['projects'])) {
    $projects = get_posts(['post_type' => 'dan_work', 'post_status' => 'publish', 'has_password' => false, 'numberposts' => 3, 'meta_key' => '_dan_work_category', 'meta_value' => $category_title]);
}
$editor_copy = trim(wp_strip_all_tags($page->post_content));
$placeholder = 'We combine thoughtful strategy, creative direction and technical execution to build digital experiences tailored to your goals.';
$visual = static function (string $class, bool $lazy = false) use ($page, $art, $title): void {
    echo '<figure class="' . esc_attr($class) . '">';
    if (has_post_thumbnail($page)) {
        echo get_the_post_thumbnail($page, 'large', ['loading' => $lazy ? 'lazy' : 'eager', 'sizes' => '(max-width: 760px) 92vw, 48vw', 'alt' => get_post_meta(get_post_thumbnail_id($page), '_wp_attachment_image_alt', true) ?: $title]);
    } else {
        printf('<img src="%s" width="720" height="540" alt="%s" decoding="async">',
            esc_url($art), esc_attr('Concept diagram for ' . $title));
    }
    echo '<figcaption>' . esc_html(has_post_thumbnail($page) ? $title : 'Concept artwork · ' . $title) . '</figcaption></figure>';
};
get_header();
?>
<main id="main" class="ds" data-category="<?php echo esc_attr($category); ?>" data-service="<?php echo esc_attr($page->post_name); ?>">
    <nav class="ds-wrap ds-crumb" aria-label="Breadcrumb">
        <ol>
            <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
            <li><a href="<?php echo esc_url(dan_page_url('services')); ?>">Services</a></li>
            <?php if (!$is_category && $category_page) { ?><li><a href="<?php echo esc_url(get_permalink($category_page)); ?>"><?php echo esc_html($category_title); ?></a></li><?php } ?>
            <li aria-current="page"><?php echo esc_html($title); ?></li>
        </ol>
    </nav>
    <section class="ds-wrap ds-hero">
        <div class="ds-hero-copy">
            <p class="ds-kicker"><?php echo esc_html($is_category ? 'Service overview' : $category_title); ?></p>
            <h1><?php echo esc_html($title); ?></h1>
            <p class="ds-lead"><?php echo esc_html($data['headline']); ?></p>
            <p><?php echo esc_html($data['description']); ?></p>
            <?php if ($page->post_name === 'creative-digital-experiences') { ?>
                <p><a class="ds-link" href="<?php echo esc_url(add_query_arg('experience_lab', '1', get_permalink($page)) . '#experience-lab'); ?>">Try the interactive Experience Lab ↗</a></p>
            <?php } ?>
            <div class="ds-actions"><a class="ds-button" href="<?php echo esc_url($project_url); ?>">Start a Project <span aria-hidden="true">↗</span></a>
                <a class="ds-link" href="<?php echo esc_url($work_url); ?>">Explore Our Work <span aria-hidden="true">↗</span></a></div>
        </div>
        <?php $visual('ds-hero-art'); ?>
    </section>
    <section class="ds-band">
        <div class="ds-wrap ds-split">
            <div><p class="ds-kicker">Overview</p><h2><?php echo esc_html($data['headline']); ?></h2>
                <p><?php echo esc_html($data['overview']); ?></p>
                <?php if ($editor_copy !== '' && $editor_copy !== $placeholder) { ?><div class="ds-editor"><?php the_content(); ?></div><?php } ?>
            </div>
            <aside class="ds-audience"><h3>Who we work with</h3><ul><?php foreach ($data['audience'] as $item) { ?><li><?php echo esc_html($item); ?></li><?php } ?></ul></aside>
        </div>
    </section>
    <?php if ($is_category) { ?>
        <section class="ds-wrap ds-section"><p class="ds-kicker">Explore the discipline</p><h2><?php echo esc_html($category_title); ?> services</h2>
            <div class="ds-grid">
            <?php foreach ($children as $slug => $label) { $url = dan_subservice_url($category, $slug, (string) get_theme_mod('dan_services_' . $slug . '_link'));
                if (!$url) { continue; } ?>
                <article class="ds-card"><h3><a href="<?php echo esc_url($url); ?>"><?php echo esc_html($label); ?> ↗</a></h3>
                    <p><?php echo esc_html(dan_catalogue_defaults()[$slug]['description']); ?></p></article>
            <?php } ?>
            </div>
        </section>
    <?php } ?>
    <section class="ds-wrap ds-section ds-split ds-offer">
        <div><p class="ds-kicker">Capabilities</p><h2>What we offer</h2>
            <ul class="ds-capabilities"><?php foreach ($data['capabilities'] as $item) { ?><li><?php echo esc_html($item); ?></li><?php } ?></ul></div>
        <div><p class="ds-kicker">Practical benefits</p><h2>What you take away</h2>
            <ul class="ds-benefits"><?php foreach ($data['benefits'] as $item) { ?><li><span aria-hidden="true">✓</span> <?php echo esc_html($item); ?></li><?php } ?></ul></div>
    </section>
    <section class="ds-band ds-showcase">
        <div class="ds-wrap ds-split">
            <div><p class="ds-kicker">Illustrative concept</p><h2><?php echo esc_html($title); ?> in practice</h2>
                <p><?php echo esc_html($data['description']); ?></p>
                <a class="ds-link" href="<?php echo esc_url($work_url); ?>">View the portfolio ↗</a></div>
            <div class="ds-demo" aria-label="<?php echo esc_attr($title . ' concept scope'); ?>">
                <div class="ds-demo-top"><span aria-hidden="true">● ● ●</span><span><?php echo esc_html($title); ?></span></div>
                <?php
                $demo_items = array_slice($data['capabilities'], 0, 3);
                if (has_post_thumbnail($page)) {
                    echo get_the_post_thumbnail($page, 'medium_large', ['loading' => 'lazy', 'alt' => get_post_meta(get_post_thumbnail_id($page), '_wp_attachment_image_alt', true) ?: $title]);
                } else {
                    printf('<img src="%s" alt="%s" loading="lazy" decoding="async">', esc_url($showcase), esc_attr('Concept example for ' . $title));
                }
                ?>
                <ul><?php foreach ($demo_items as $index => $item) { ?><li><span aria-hidden="true"><?php echo esc_html('0' . ($index + 1)); ?></span><?php echo esc_html($item); ?></li><?php } ?></ul>
                <small>Illustrative scope · no client results shown</small>
            </div>
        </div>
    </section>
    <section class="ds-wrap ds-section" data-ds-process>
        <p class="ds-kicker">Our approach</p><h2>How the work moves forward</h2>
        <ol class="ds-process"><?php foreach ($data['process'] as $i => $step) { ?>
            <li><span aria-hidden="true"><?php echo esc_html(str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT)); ?></span><h3><?php echo esc_html($step); ?></h3></li>
        <?php } ?></ol>
        <h3 class="ds-tool-title">Tools and technologies</h3>
        <ul class="ds-pills"><?php foreach ($data['technologies'] as $item) { ?><li><?php echo esc_html($item); ?></li><?php } ?></ul>
    </section>
    <?php if ($projects) { ?>
    <section class="ds-band"><div class="ds-wrap ds-section"><p class="ds-kicker">Portfolio</p><h2>Related work</h2><div class="ds-grid">
        <?php foreach ($projects as $project) { ?>
            <article class="ds-card"><?php echo get_the_post_thumbnail($project, 'medium_large', ['loading' => 'lazy']); ?>
                <h3><a href="<?php echo esc_url(get_permalink($project)); ?>"><?php echo esc_html(get_the_title($project)); ?> ↗</a></h3>
                <p><?php echo esc_html(get_the_excerpt($project)); ?></p></article>
        <?php } ?>
    </div></div></section>
    <?php } ?>
    <section class="ds-wrap ds-section ds-split">
        <div><p class="ds-kicker">Questions</p><h2>Before we begin</h2></div>
        <div class="ds-faq"><?php foreach ($data['faq'] as $entry) { [$question, $answer] = array_map('trim', explode('|', $entry, 2)); ?>
            <details><summary><?php echo esc_html($question); ?></summary><p><?php echo esc_html($answer); ?></p></details>
        <?php } ?></div>
    </section>
    <section class="ds-band"><div class="ds-wrap ds-section"><h2>Related services</h2>
        <ul class="ds-related">
            <?php if (!$is_category) { ?><li><a href="<?php echo esc_url(dan_service_url($category)); ?>"><?php echo esc_html($category_title); ?> ↗</a></li><?php } ?>
            <?php foreach (array_unique($related) as $slug) {
                if ($slug === $page->post_name) { continue; }
                $label = $children[$slug] ?? dan_creative_worlds()[$slug][0] ?? '';
                $url = isset($children[$slug]) ? dan_subservice_url($category, $slug, (string) get_theme_mod('dan_services_' . $slug . '_link'))
                    : ($label ? dan_service_url($slug) : '');
                if ($url && $label) { ?><li><a href="<?php echo esc_url($url); ?>"><?php echo esc_html($label); ?> ↗</a></li><?php }
            } ?>
        </ul>
    </div></section>
    <section class="ds-close"><div class="ds-wrap ds-split"><div><p class="ds-kicker">Project inquiry</p><h2><?php echo esc_html($data['cta']); ?></h2></div>
        <a class="ds-button" href="<?php echo esc_url($project_url); ?>">Start a Project <span aria-hidden="true">↗</span></a></div></section>
</main>
<?php get_footer(); ?>

