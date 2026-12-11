<?php
$project = $args['project'];
?>
<section class="selected-work" id="selected-work" aria-labelledby="selected-work-title" tabindex="-1">
    <div class="feature-slot" id="portfolio-feature">
        <a class="work-feature" href="#project-details" aria-label="<?php echo esc_attr('View ' . $project['name']); ?>">
            <img src="<?php echo esc_url($project['image']); ?>" alt="" loading="eager" decoding="async">
            <span class="work-feature-meta">
                <span><span>Concept study / Architecture</span><strong><?php echo esc_html($project['name']); ?></strong></span>
                <span class="feature-open" aria-hidden="true">↗</span>
            </span>
        </a>
    </div>
    <div class="selected-heading">
        <p class="ed-kicker"><span>01</span> / Exhibition</p>
        <h2 id="selected-work-title">Selected Work<span>.</span></h2>
    </div>
    <article class="project-detail" id="project-details" aria-labelledby="project-detail-title" tabindex="-1">
        <p class="ed-kicker" id="project-detail-title" data-rail-node><span>01</span> / <?php echo esc_html($project['name']); ?></p>
        <p><?php echo esc_html($project['description']); ?></p>
    </article>
    <?php get_template_part('editorial-work'); ?>
</section>
