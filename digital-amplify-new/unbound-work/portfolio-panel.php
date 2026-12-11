<?php
$project = $args['project'];
$studio = dan_page_url('studio') ?: '#project-details';
$contact = get_theme_mod('dan_project_url') ?: dan_page_url('contact') ?: '#project-details';
?>
<div class="portfolio-home" id="portfolio-feature">
    <section class="portfolio-panel" aria-label="Featured work">
        <div class="portfolio-artboard">
            <div class="portfolio-image">
                <img src="<?php echo esc_url($project['image']); ?>" alt="" decoding="async">
                <svg viewBox="0 0 960 454" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <defs>
                        <linearGradient id="portfolio-image-shade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="720" y2="454">
                            <stop offset="0" stop-color="#08090b" stop-opacity=".933333"/>
                            <stop offset=".65" stop-color="#08090b" stop-opacity=".207843"/>
                            <stop offset="1" stop-color="#08090b" stop-opacity=".019608"/>
                        </linearGradient>
                    </defs>
                    <rect width="960" height="454" fill="url(#portfolio-image-shade)"/>
                </svg>
            </div>
            <nav class="portfolio-project-nav" aria-label="Portfolio navigation">
                <a class="feature-brand feature-type" data-baseline="34" href="#selected-work"><i aria-hidden="true"></i><?php echo esc_html($project['name']); ?></a>
                <span class="feature-nav-links feature-type" data-baseline="34"><i aria-hidden="true"></i><a href="#selected-work"><?php echo esc_html($project['nav'][0]); ?></a><a href="<?php echo esc_url($studio); ?>"><?php echo esc_html($project['nav'][1]); ?></a><a href="<?php echo esc_url($contact); ?>"><?php echo esc_html($project['nav'][2]); ?></a></span>
            </nav>
            <p class="feature-kicker feature-type" data-baseline="264.08"><i aria-hidden="true"></i><?php echo esc_html($project['eyebrow']); ?></p>
            <h2 class="feature-headline">
                <span class="feature-type" data-baseline="330.08"><i aria-hidden="true"></i><?php echo esc_html($project['headline_first']); ?></span><span class="feature-type" data-baseline="406.08"><i aria-hidden="true"></i><?php echo esc_html($project['headline_second']); ?></span>
            </h2>
            <a class="feature-action" href="#project-details"><span class="feature-type" data-baseline="20"><i aria-hidden="true"></i><?php echo esc_html($project['action']); ?></span></a>
            <span class="feature-index feature-type" data-baseline="538" aria-hidden="true"><i></i><?php echo esc_html($project['index']); ?></span>
        </div>
    </section>
</div>
<section class="selected-work" id="selected-work" aria-labelledby="selected-work-title" tabindex="-1">
    <div class="selected-heading">
        <p>Digital Amplify / Portfolio</p>
        <h2 id="selected-work-title">Selected Work<span>.</span></h2>
    </div>
    <a class="work-feature" href="#project-details">
        <img src="<?php echo esc_url($project['image']); ?>" alt="" loading="lazy" decoding="async">
        <span class="work-feature-meta"><span><strong><?php echo esc_html($project['name']); ?></strong><span>Concept study / Architecture</span></span><span aria-hidden="true">↗</span></span>
    </a>
    <article class="project-detail" id="project-details" aria-labelledby="project-detail-title" tabindex="-1">
        <p>Concept study / Digital experience</p>
        <h3 id="project-detail-title"><?php echo esc_html($project['name']); ?></h3>
        <p><?php echo esc_html($project['description']); ?></p>
        <a href="#selected-work">← Back to Selected Work</a>
    </article>
    <?php get_template_part('editorial-work'); ?>
</section>
