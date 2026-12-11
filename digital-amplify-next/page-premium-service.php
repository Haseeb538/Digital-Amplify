<?php
defined('ABSPATH') || exit;
$page = dan_current_catalogue_page();
$slug = $page->post_name;
$creative = dan_premium_services()[$slug];
$content = dan_catalogue_copy($page);
$custom = (array) get_post_meta($page->ID, '_dan_service_copy', true);
$children = dan_services_data()[$slug][2];
$title = get_the_title($page);
$portfolio = dan_premium_portfolio_page();
$work_url = $portfolio ? get_permalink($portfolio) : home_url('/#selected-work');
$inquiry = get_theme_mod('dan_project_url') ?: add_query_arg('inquiry_service', $slug, home_url('/')) . '#project-inquiry';
$body = trim(wp_strip_all_tags($page->post_content));
$placeholder = 'We combine thoughtful strategy, creative direction and technical execution to build digital experiences tailored to your goals.';
if ($slug === 'creative-digital-experiences') {
    require get_theme_file_path('creative-experiences-editorial.php');
    return;
}
$projects = dan_premium_projects();
$case = null;
foreach ($projects as $item) {
    if (strcasecmp($item['title'], $creative['case']) === 0 || in_array((string) ($item['record'] ?? 0), $content['projects'] ?? [], true) || (!$item['concept'] && $item['group'] === $slug)) {
        $case = $item;
        break;
    }
}
get_header();
?>
<main class="ds premium-service" id="main" data-category="<?php echo esc_attr($slug); ?>">
    <nav class="ds-wrap ds-crumb" aria-label="Breadcrumb"><ol>
        <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
        <li><a href="<?php echo esc_url(dan_page_url('services')); ?>">Services</a></li>
        <li aria-current="page"><?php echo esc_html($title); ?></li>
    </ol></nav>
    <section class="ds-wrap ps-hero">
        <div class="ps-title">
            <p class="ds-kicker"><?php echo esc_html($title); ?></p>
            <h1><?php echo esc_html($custom['headline'] ?? $creative['headline']); ?></h1>
            <p class="ps-intro"><?php echo esc_html($custom['description'] ?? $creative['intro']); ?></p>
            <div class="ds-actions"><a class="ds-button" href="<?php echo esc_url($inquiry); ?>">Start a Project <span aria-hidden="true">↗</span></a>
                <a class="ds-link" href="#service-capabilities">Explore Capabilities <span aria-hidden="true">↓</span></a></div>
        </div>
        <figure class="ps-art">
            <?php if (has_post_thumbnail($page)) {
                echo get_the_post_thumbnail($page, 'large', ['loading' => 'eager', 'sizes' => '(max-width: 760px) 92vw, 640px']);
            } else {
                dan_premium_media($creative['art'], $creative['alt'], true);
            } ?>
            <figcaption><?php echo esc_html(has_post_thumbnail($page) ? $title : 'Concept study · ' . $title); ?></figcaption>
        </figure>
    </section>
    <section class="ds-wrap ds-section ps-overview">
        <div><p class="ds-kicker">Overview</p><h2>What this service makes possible.</h2></div>
        <div><p><?php echo esc_html($custom['overview'] ?? $creative['overview']); ?></p>
            <?php if ($body !== '' && $body !== $placeholder) { ?><div class="ds-editor"><?php the_content(); ?></div><?php } ?>
            <ul class="ps-benefits"><?php foreach ($content['benefits'] as $benefit) { ?><li><?php echo esc_html($benefit); ?></li><?php } ?></ul>
        </div>
    </section>
    <section class="ps-tint" id="service-capabilities">
        <div class="ds-wrap ds-section ps-overview">
            <div><p class="ds-kicker">What we do</p><h2>Capabilities</h2>
                <p><?php echo esc_html($creative['short']); ?></p>
                <?php if (!empty($custom['capabilities'])) { ?><ul class="ps-benefits"><?php foreach ($custom['capabilities'] as $capability) { ?><li><?php echo esc_html($capability); ?></li><?php } ?></ul><?php } ?>
            </div>
            <div class="ps-capabilities">
                <?php foreach ($children as $key => $name) { $record = dan_catalogue_page($key, $slug); $brief = $record ? dan_catalogue_copy($record) : dan_catalogue_defaults()[$key]; ?>
                    <details id="<?php echo esc_attr($key); ?>"><summary><?php echo esc_html($name); ?></summary>
                        <p><?php echo esc_html($brief['description']); ?></p></details>
                <?php } ?>
            </div>
        </div>
    </section>
    <section class="ds-wrap ds-section ps-showcase">
        <div class="ps-showcase-head"><div><p class="ds-kicker">Selected demonstration</p><h2>See the work in context.</h2></div><p><?php echo esc_html($creative['demonstration']); ?></p></div>
        <?php get_template_part('premium-service-demo', null, ['slug' => $slug]); ?>
    </section>
    <section class="ds-wrap ds-section" data-ds-process>
        <p class="ds-kicker">Our process</p><h2>From brief to delivery.</h2>
        <ol class="ds-process"><?php foreach (($custom['process'] ?? $creative['process']) as $i => $step) { ?>
            <li><span aria-hidden="true"><?php echo esc_html('0' . ($i + 1)); ?></span><h3><?php echo esc_html($step); ?></h3></li>
        <?php } ?></ol>
        <h3 class="ds-tool-title">Tools and technologies</h3>
        <ul class="ds-pills"><?php foreach ($content['technologies'] as $item) { ?><li><?php echo esc_html($item); ?></li><?php } ?></ul>
    </section>
    <?php if ($case) { ?>
    <section class="ps-tint"><div class="ds-wrap ds-section ps-case">
        <div><?php dan_premium_project_image($case); ?></div>
        <div><p class="ds-kicker"><?php echo $case['concept'] ? 'Concept study' : 'Selected work'; ?></p><h2><?php echo esc_html($case['title']); ?></h2>
            <p><?php echo esc_html($case['summary']); ?></p>
            <p><a class="ds-link" href="<?php echo esc_url($case['link'] ?: $work_url . '#' . $case['id']); ?>">Explore the project ↗</a></p></div>
    </div></section>
    <?php } ?>
    <section class="ds-wrap ds-section ps-overview">
        <div><p class="ds-kicker">Questions</p><h2>Before we begin.</h2></div>
        <div class="ds-faq"><?php foreach ($content['faq'] as $entry) { [$question, $answer] = array_map('trim', explode('|', $entry, 2)); ?>
            <details><summary><?php echo esc_html($question); ?></summary><p><?php echo esc_html($answer); ?></p></details>
        <?php } ?></div>
    </section>
    <section class="ds-wrap ds-section ps-related"><h2>Related services</h2><ul class="ds-related">
        <?php foreach (dan_premium_services() as $key => $entry) {
            if ($key !== $slug && (empty($custom['related']) || in_array($key, $custom['related'], true))) { ?>
                <li><a href="<?php echo esc_url(dan_service_url($key)); ?>"><?php echo esc_html(dan_creative_worlds()[$key][0]); ?> ↗</a></li>
        <?php }} ?>
    </ul></section>
    <section class="ds-close"><div class="ds-wrap ds-split"><div><p class="ds-kicker">Project inquiry</p><h2><?php echo esc_html($content['cta']); ?></h2></div>
        <a href="<?php echo esc_url($inquiry); ?>" class="ds-button">Start a Project <span aria-hidden="true">↗</span></a></div></section>
</main>
<?php get_footer(); ?>

