<?php
defined('ABSPATH') || exit;
$worlds = dan_creative_worlds();
$benefits = [
    'Make complex ideas easier to grasp' => 'Give people a clear way to explore a product, place or story at their own pace.',
    'Create a reason to participate' => 'Design an interaction that supports the message and gives each choice useful feedback.',
    'Reach people in different settings' => 'Plan for touch, keyboard input and reduced motion from the start.',
];
$deliverables = $custom['benefits'] ?? $content['benefits'];
get_header();
?>
<main id="main" class="ds premium-service cde-page" data-category="creative-digital-experiences">
    <nav class="ds-wrap ds-crumb" aria-label="Breadcrumb"><ol>
        <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
        <li><a href="<?php echo esc_url(dan_page_url('services')); ?>">Services</a></li>
        <li aria-current="page"><?php echo esc_html($title); ?></li>
    </ol></nav>

    <section class="ds-wrap ps-hero" aria-labelledby="cde-title">
        <div class="ps-title">
            <p class="ds-kicker"><?php echo esc_html($title); ?></p>
            <h1 id="cde-title"><?php echo esc_html($custom['headline'] ?? $creative['headline']); ?></h1>
            <p class="ps-intro"><?php echo esc_html($custom['description'] ?? $creative['intro']); ?></p>
            <div class="ds-actions">
                <a class="ds-button" href="<?php echo esc_url($inquiry); ?>">Start a Project <span aria-hidden="true">↗</span></a>
                <a class="ds-link" href="#service-capabilities">Explore capabilities <span aria-hidden="true">↓</span></a>
            </div>
        </div>
        <figure class="ps-art">
            <?php if (has_post_thumbnail($page)) {
                echo get_the_post_thumbnail($page, 'large', ['loading' => 'eager', 'sizes' => '(max-width: 760px) 92vw, 640px']);
            } else {
                dan_premium_media($creative['art'], $creative['alt'], true);
            } ?>
            <figcaption><?php echo esc_html(has_post_thumbnail($page) ? $title : 'Spatial experience · Concept artwork'); ?></figcaption>
        </figure>
    </section>

    <section class="ds-wrap ds-section ps-overview cde-ruled" aria-labelledby="cde-intro">
        <div><p class="ds-kicker">Introduction</p><h2 id="cde-intro">Designed for participation.</h2></div>
        <div>
            <p><?php echo esc_html($custom['overview'] ?? $creative['overview']); ?></p>
            <?php if ($body !== '' && $body !== $placeholder) { ?><div class="ds-editor"><?php the_content(); ?></div><?php } ?>
        </div>
    </section>

    <section class="ps-tint" id="service-capabilities" aria-labelledby="cde-capabilities">
        <div class="ds-wrap ds-section ps-overview">
            <div><p class="ds-kicker">Capabilities</p><h2 id="cde-capabilities">The right format for the story.</h2>
                <?php if (!empty($custom['capabilities'])) { ?><ul class="ps-benefits"><?php foreach ($custom['capabilities'] as $capability) { ?><li><?php echo esc_html($capability); ?></li><?php } ?></ul><?php } ?>
            </div>
            <div class="ps-capabilities">
                <?php foreach ($children as $key => $name) {
                    $record = dan_catalogue_page($key, $slug);
                    $brief = $record ? dan_catalogue_copy($record) : (dan_catalogue_defaults()[$key] ?? []);
                    ?>
                    <article class="cde-capability" id="<?php echo esc_attr($key); ?>">
                        <h3><?php echo esc_html($name); ?></h3>
                        <?php if (!empty($brief['description'])) { ?><p><?php echo esc_html($brief['description']); ?></p><?php } ?>
                    </article>
                <?php } ?>
            </div>
        </div>
    </section>

    <section class="ds-wrap ds-section" aria-labelledby="cde-showcase">
        <div class="ps-showcase-head"><div><p class="ds-kicker">Visual showcase</p><h2 id="cde-showcase">From browser to built space.</h2></div>
            <p>Concept studies for three settings, from an immersive website to a shared physical experience.</p></div>
        <p><a class="ds-link" href="<?php echo esc_url(add_query_arg('experience_lab', '1', get_permalink($page)) . '#experience-lab'); ?>">Visit the existing Experience Lab <span aria-hidden="true">↗</span></a></p>
        <div class="cde-gallery">
            <figure><?php dan_premium_media('experience-websites', 'Architectural website concept displayed on layered screens'); ?><figcaption>Immersive websites</figcaption></figure>
            <figure><?php dan_premium_media('experience-interactive', 'Interactive product presentation concept'); ?><figcaption>Interactive presentations</figcaption></figure>
            <figure><?php dan_premium_media('experience-installations', 'Large-scale visual installation concept'); ?><figcaption>Digital installations</figcaption></figure>
        </div>
    </section>

    <section class="ps-tint" aria-labelledby="cde-benefits">
        <div class="ds-wrap ds-section">
            <p class="ds-kicker">Benefits</p><h2 id="cde-benefits">What the experience can do.</h2>
            <ul class="cde-benefits">
                <?php foreach ($benefits as $heading => $description) { ?>
                    <li><h3><?php echo esc_html($heading); ?></h3><p><?php echo esc_html($description); ?></p></li>
                <?php } ?>
            </ul>
        </div>
    </section>

    <section class="ds-wrap ds-section" aria-labelledby="cde-process">
        <p class="ds-kicker">Process</p><h2 id="cde-process">From idea to tested experience.</h2>
        <ol class="ds-process">
            <?php foreach (($custom['process'] ?? $creative['process']) as $index => $step) { ?>
                <li><span aria-hidden="true"><?php echo esc_html(sprintf('%02d', $index + 1)); ?></span><h3><?php echo esc_html($step); ?></h3></li>
            <?php } ?>
        </ol>
    </section>

    <section class="ds-wrap ds-section cde-ruled cde-split" aria-label="Deliverables and technologies">
        <div><p class="ds-kicker">Deliverables</p><h2>What you receive.</h2>
            <ul class="ps-benefits"><?php foreach ($deliverables as $item) { ?><li><?php echo esc_html($item); ?></li><?php } ?></ul>
        </div>
        <div><p class="ds-kicker">Technologies</p><h2>Tools for the experience.</h2>
            <p>We select tools based on how people will use the experience and which devices it needs to support.</p>
            <ul class="ds-pills"><?php foreach ($content['technologies'] as $item) { ?><li><?php echo esc_html($item); ?></li><?php } ?></ul>
        </div>
    </section>

    <section class="ps-tint" aria-labelledby="cde-faq">
        <div class="ds-wrap ds-section ps-overview">
            <div><p class="ds-kicker">FAQs</p><h2 id="cde-faq">Before we begin.</h2></div>
            <div class="ds-faq"><?php foreach ($content['faq'] as $entry) {
                $parts = array_map('trim', explode('|', $entry, 2));
                if (count($parts) !== 2 || $parts[0] === '' || $parts[1] === '') { continue; }
                ?>
                <details><summary><?php echo esc_html($parts[0]); ?></summary><p><?php echo esc_html($parts[1]); ?></p></details>
            <?php } ?></div>
        </div>
    </section>

    <section class="ds-wrap ds-section ps-related" aria-labelledby="cde-related"><h2 id="cde-related">Related services</h2>
        <ul class="ds-related"><?php foreach (dan_premium_services() as $key => $entry) {
            if ($key === $slug || (!empty($custom['related']) && !in_array($key, $custom['related'], true))) { continue; }
            ?>
            <li><a href="<?php echo esc_url(dan_service_url($key)); ?>"><?php echo esc_html($worlds[$key][0]); ?> <span aria-hidden="true">↗</span></a></li>
        <?php } ?></ul>
    </section>

    <section class="ds-close" aria-labelledby="cde-cta"><div class="ds-wrap ds-split">
        <div><p class="ds-kicker">Project inquiry</p><h2 id="cde-cta"><?php echo esc_html($content['cta']); ?></h2></div>
        <a href="<?php echo esc_url($inquiry); ?>" class="ds-button">Start a Project <span aria-hidden="true">↗</span></a>
    </div></section>
</main>
<?php get_footer(); ?>
