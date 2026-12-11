<?php
/**
 * Template Name: Everything Connected
 * Template Post Type: page
 */
get_header();
$services = dan_services_data();
$worlds = dan_creative_worlds();
$hero = wp_get_attachment_image_url((int) get_theme_mod('dan_services_hero_image'), 'full');
$cta = get_theme_mod('dan_services_cta_url') ?: get_theme_mod('dan_project_url') ?: home_url('/#project-inquiry');
?>
<main id="main" class="services-page">
    <section class="services-opening" aria-labelledby="services-title">
        <div class="services-stage" data-services-stage>
            <picture class="services-stage-image">
                <?php if (!$hero) { ?>
                    <source media="(max-width: 650px)" srcset="<?php echo esc_url(get_theme_file_uri('assets/media/services-hero-mobile.webp')); ?>">
                <?php } ?>
                <img src="<?php echo esc_url($hero ?: get_theme_file_uri('assets/media/services-hero.webp')); ?>" alt="" fetchpriority="high" decoding="async">
            </picture>
            <?php if (!$hero) { ?><canvas class="services-canvas" aria-hidden="true" hidden></canvas><?php } ?>
            <div class="services-hero-copy">
                <p class="ed-kicker"><span>Digital Amplify</span> / Our capabilities</p>
                <h1 id="services-title"><span><?php echo esc_html(dan_services_copy('hero_first')); ?></span><span><?php echo esc_html(dan_services_copy('hero_second')); ?></span></h1>
                <p><?php echo esc_html(dan_services_copy('intro')); ?></p>
                <p class="services-disciplines"><?php echo esc_html(dan_services_copy('disciplines')); ?></p>
            </div>
            <a class="services-explore" href="#service-creative-digital-experiences"><span aria-hidden="true">↓</span> Explore capabilities</a>
        </div>
    </section>

    <?php while (have_posts()) { the_post(); if (trim(get_the_content()) !== '') { ?>
        <div class="services-editor-content"><?php the_content(); ?></div>
    <?php } } ?>

    <div class="services-journey ed-section">
        <nav class="services-index" aria-label="Jump to a service">
            <p class="ed-kicker">Capabilities</p>
            <?php $i = 0; foreach ($services as $slug => $data) { ?>
                <a href="#service-<?php echo esc_attr($slug); ?>"><span><?php echo esc_html(sprintf('%02d', ++$i)); ?></span> <?php echo esc_html(get_theme_mod('dan_services_' . $slug . '_title', $worlds[$slug][0])); ?></a>
            <?php } ?>
        </nav>
        <div class="process-flow">
            <ol class="process-stages services-list" data-process>
                <?php $i = 0; foreach ($services as $slug => [$headline, $default_image, $subservices]) {
                    $title = get_theme_mod('dan_services_' . $slug . '_title', $worlds[$slug][0]);
                    $description = get_theme_mod('dan_services_' . $slug . '_description') ?: $worlds[$slug][1];
                    $image = (int) get_theme_mod('dan_services_' . $slug . '_image');
                    $video = (string) get_theme_mod('dan_services_' . $slug . '_video');
                    $video_path = wp_parse_url($video, PHP_URL_PATH) ?: '';
                    $detail = dan_service_detail_url($slug);
                    $demo = !$image && in_array($slug, ['web-design-development', '3d-motion'], true);
                    ?>
                    <li class="process-stage service-article" id="service-<?php echo esc_attr($slug); ?>" tabindex="-1">
                        <div class="process-copy">
                            <p class="ed-kicker"><span class="process-number"><?php echo esc_html(sprintf('%02d', ++$i)); ?></span> / <?php echo esc_html($title); ?></p>
                            <h2><?php echo esc_html(get_theme_mod('dan_services_' . $slug . '_headline', $headline)); ?></h2>
                            <p class="service-description"><?php echo esc_html($description); ?></p>
                            <a class="ed-text-link" href="<?php echo esc_url($detail ?: '#scope-' . $slug); ?>">Explore Service <span aria-hidden="true">↗</span></a>
                        </div>
                        <span class="process-node" aria-hidden="true"></span>
                        <figure class="process-media service-visual" <?php if ($demo) { ?>data-service-demo="<?php echo esc_attr($slug); ?>"<?php } ?>>
                            <?php dan_editorial_image($image ?: $default_image, '', '(max-width: 700px) 88vw, 43vw'); ?>
                            <?php if (preg_match('/\.(mp4|webm)$/i', $video_path)) { ?>
                                <video controls playsinline preload="none" aria-label="<?php echo esc_attr($title . ' preview'); ?>" src="<?php echo esc_url($video); ?>"></video>
                            <?php } ?>
                            <?php if (!$image) { ?><figcaption><?php echo esc_html($slug === 'growth-marketing' ? 'Campaign concept / Illustrative planning, no results data' : 'Studio concept / Illustrative work'); ?></figcaption><?php } ?>
                        </figure>
                        <div class="service-scope" id="scope-<?php echo esc_attr($slug); ?>" tabindex="-1">
                            <ul aria-label="<?php echo esc_attr($title . ' capabilities'); ?>">
                                <?php foreach ($subservices as $key => $label) {
                                    $link = dan_subservice_url($slug, $key, (string) get_theme_mod('dan_services_' . $key . '_link'));
                                    ?><li id="capability-<?php echo esc_attr($key); ?>"><?php if ($link) { ?><a href="<?php echo esc_url($link); ?>"><?php echo esc_html($label); ?> <span aria-hidden="true">↗</span></a><?php } else { ?><?php echo esc_html($label); ?><?php } ?></li>
                                <?php } ?>
                            </ul>
                        </div>
                    </li>
                <?php } ?>
            </ol>
        </div>
    </div>

    <section class="ed-section connected-work" aria-labelledby="connected-title">
        <p class="ed-kicker"><span>06</span> / Connected capabilities</p>
        <h2 class="ed-title ed-mask" id="connected-title"><span><b>One idea.</b></span><span><b>Many disciplines.</b></span></h2>
        <div class="connected-grid">
            <ol data-chain>
                <?php foreach ([
                    'Strategy' => 'Set the direction and define the audience.',
                    'Branding' => 'Give the idea a recognizable identity.',
                    'Design' => 'Shape how people see and use the experience.',
                    'Development' => 'Build a responsive, accessible interface.',
                    'Motion' => 'Direct attention through pacing and movement.',
                    'Growth' => 'Plan how the campaign will reach its audience.',
                ] as $name => $copy) { ?><li><strong><?php echo esc_html($name); ?></strong><span><?php echo esc_html($copy); ?></span></li><?php } ?>
            </ol>
            <figure class="ed-reveal"><?php dan_editorial_image('services-growth'); ?></figure>
        </div>
    </section>

    <section class="ed-section services-close" aria-labelledby="services-cta-title" data-contact>
        <div class="contact-lead">
            <div><p class="ed-kicker">Digital Amplify / Start a conversation</p>
                <h2 class="ed-title ed-mask" id="services-cta-title"><span><b><?php echo esc_html(dan_services_copy('cta_first')); ?></b></span><span><b><?php echo esc_html(dan_services_copy('cta_second')); ?></b></span></h2>
            </div>
            <a class="contact-cta" data-magnetic href="<?php echo esc_url($cta); ?>"><?php echo esc_html(dan_services_copy('cta_label')); ?> <span aria-hidden="true">↗</span></a>
        </div>
    </section>
</main>
<?php get_footer(); ?>
