<?php
get_header();
$poster = wp_get_attachment_image_url((int) get_theme_mod('dan_poster'), 'full');
$worlds = dan_creative_worlds();
$project = dan_featured_project();
$showreel = wp_get_attachment_url((int) get_theme_mod('dan_showreel'));
$scene = get_theme_file_path('assets/media/awakening.glb');
$reflection = get_theme_file_path('assets/media/chamber.hdr');
?>
<main id="main">
    <section class="journey" aria-labelledby="awakening-title"
        <?php if (!$poster) { ?>data-chamber="<?php echo esc_url(get_theme_file_uri('assets/media/chamber-clean.webp')); ?>" data-portal="<?php echo esc_url(get_theme_file_uri('assets/media/portal-shell.webp')); ?>"<?php } ?>
        <?php if (is_readable($scene) && is_readable($reflection)) { ?>
            data-scene="<?php echo esc_url(get_theme_file_uri('assets/media/awakening.glb')); ?>"
            data-reflection="<?php echo esc_url(get_theme_file_uri('assets/media/chamber.hdr')); ?>"
        <?php } ?>>
        <div class="stage"
            data-gallery="<?php echo esc_url(get_theme_file_uri('assets/media/creative-chamber.webp')); ?>"
            data-project="<?php echo esc_url($project['image']); ?>"
            data-identity="<?php echo esc_url(get_theme_file_uri('assets/media/vanta-identity.webp')); ?>"
            data-sphere="<?php echo esc_url(get_theme_file_uri('assets/media/ecosystem-sphere.webp')); ?>"
            data-installation="<?php echo esc_url(get_theme_file_uri('assets/media/ecosystem-installation.webp')); ?>">
            <picture class="stage-art">
                <?php if (!$poster) { ?>
                    <source media="(max-width: 650px)" srcset="<?php echo esc_url(get_theme_file_uri('assets/media/awakening-mobile.webp')); ?>">
                <?php } ?>
                <img src="<?php echo esc_url($poster ?: get_theme_file_uri('assets/media/awakening.webp')); ?>" alt="" fetchpriority="high" width="1672" height="941">
            </picture>
            <img class="tunnel-plate" data-src="<?php echo esc_url(get_theme_file_uri('assets/media/portal-tunnel.webp')); ?>" alt="" hidden>
            <canvas class="tunnel-world" aria-hidden="true" hidden></canvas>
            <canvas class="hybrid-world" aria-hidden="true" hidden></canvas>
            <canvas class="world" aria-hidden="true" hidden></canvas>
            <div class="stage-shade" aria-hidden="true"></div>
            <div class="intro-mark" aria-hidden="true">Digital Amplify <i></i></div>
            <div class="hero-copy">
                <p class="eyebrow"><?php echo esc_html(get_theme_mod('dan_eyebrow', 'Independent digital creative agency')); ?></p>
                <h1 id="awakening-title">
                    <span><b><?php echo esc_html(get_theme_mod('dan_headline_first', 'Beyond the')); ?></b></span>
                    <span><b><?php echo esc_html(get_theme_mod('dan_headline_second', 'Ordinary.')); ?></b></span>
                </h1>
                <p class="support"><?php echo esc_html(get_theme_mod('dan_description', 'We design, build and amplify digital experiences that make brands impossible to ignore.')); ?></p>
                <?php if ($showreel) { ?>
                    <a class="reel" href="<?php echo esc_url($showreel); ?>" data-showreel><i aria-hidden="true">▶</i> Watch Showreel</a>
                    <dialog class="showreel">
                        <form method="dialog"><button aria-label="Close showreel">×</button></form>
                        <video controls playsinline preload="none" aria-label="Digital Amplify showreel"></video>
                    </dialog>
                <?php } else { ?>
                    <span class="reel" aria-disabled="true"><i aria-hidden="true">▶</i> Watch Showreel <small>Unavailable</small></span>
                <?php } ?>
            </div>
            <div class="portal-copy" aria-hidden="true">
                <h2><span><b>Great experiences</b></span><span><b>begin with a different</b></span><span><b>perspective.</b></span></h2>
            </div>
            <div class="portal-copy creative-copy" aria-hidden="true">
                <h2><span><b>Ideas transform</b></span><span><b>into real digital</b></span><span><b>experiences.</b></span></h2>
            </div>
            <div class="portal-copy universe-copy" aria-hidden="true">
                <h2><span><b>A complete digital</b></span><span><b>ecosystem for</b></span><span><b>ambitious brands.</b></span></h2>
            </div>
            <nav class="service-worlds" aria-label="Explore the creative universe" hidden>
                <?php foreach ($worlds as $slug => [$title, $description]) { ?>
                    <a data-world="<?php echo esc_attr($slug); ?>" data-description="<?php echo esc_attr($description); ?>"
                        aria-describedby="<?php echo esc_attr('world-description-' . $slug); ?>"
                        href="<?php echo esc_url(dan_service_url($slug)); ?>"><?php echo esc_html($title); ?></a>
                <?php } ?>
                <div class="world-details" aria-hidden="true" hidden><strong></strong><p></p></div>
            </nav>
            <div class="portal-copy impact-copy" aria-hidden="true">
                <h2><span><b>From imagination</b></span><span><b>to <em>impact.</em></b></span></h2>
            </div>
            <div class="stage-controls">
                <a class="skip-cinematic" href="#selected-work">Skip cinematic intro</a>
                <a class="explore" href="#awakening-departure"><i aria-hidden="true">↓</i><span>Scroll to Explore</span></a>
                <div class="chapter"><span class="chapter-one"><strong>01</strong> / The Awakening</span><span class="chapter-two" hidden><strong>02</strong> / Enter the Unknown</span><span class="chapter-three" hidden><strong>03</strong> / Imagination Takes Shape</span><span class="chapter-four" hidden><strong>04</strong> / The Creative Universe</span><span class="chapter-five" hidden><strong>05</strong> / From Imagination to Impact</span><div class="track" aria-hidden="true"><i></i></div></div>
        <?php if (is_readable($scene) && is_readable($reflection)) { ?>
                    <label class="quality" hidden>Graphics <select><option value="auto">Auto</option><option value="low">Low</option><option value="high">High</option></select></label>
                <?php } ?>
            </div>
        </div>
        <div id="awakening-departure" class="departure" aria-hidden="true"></div>
    </section>
    <section class="portal-fallback" aria-labelledby="portal-fallback-title">
        <img src="<?php echo esc_url(get_theme_file_uri('assets/media/portal-tunnel.webp')); ?>" alt="" loading="lazy" decoding="async" width="1672" height="941">
        <div><p>02 / Enter the Unknown</p><h2 id="portal-fallback-title">Great experiences begin with a different perspective.</h2></div>
    </section>
    <section class="portal-fallback creative-fallback" aria-labelledby="creative-fallback-title">
        <img src="<?php echo esc_url(get_theme_file_uri('assets/media/creative-chamber.webp')); ?>" alt="" loading="lazy" decoding="async" width="1672" height="941">
        <div><p>03 / Imagination Takes Shape</p><h2 id="creative-fallback-title">Ideas transform into real digital <em>experiences.</em></h2></div>
    </section>
    <script type="application/json" id="feature-project-data"><?php echo wp_json_encode($project, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT); ?></script>
    <?php get_template_part('portfolio-panel', null, ['project' => $project]); ?>
    <?php get_template_part('editorial-home'); ?>
</main>
<?php get_footer(); ?>
