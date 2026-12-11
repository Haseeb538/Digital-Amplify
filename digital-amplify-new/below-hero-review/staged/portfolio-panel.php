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
<section class="ref-about ref-split" id="about-digital-amplify" aria-labelledby="ref-about-title">
    <figure class="ref-art"><?php dan_editorial_image('about-hero'); ?></figure>
    <div class="ref-copy">
        <p class="ed-kicker" data-rail-node>About Digital Amplify</p>
        <h2 id="ref-about-title">A Creative Studio<br> for the <em>Digital Age.</em></h2>
        <p>We blend creativity, technology and strategy to craft immersive digital experiences that connect brands, people and possibilities.</p>
        <a class="ref-button" href="<?php echo esc_url(dan_page_url('studio') ?: '#studio'); ?>">Our Story <span>↗</span></a>
        <ul class="ref-disciplines"><li><span>◇</span>Creative<br> Technology</li><li><span>↗</span>Design &amp;<br> Innovation</li><li><span>∞</span>Strategy<br> for Growth</li></ul>
    </div>
    <nav class="ref-index" aria-label="Homepage sections">
        <a href="#about-digital-amplify" aria-label="About">01 <span>About</span></a><a href="#selected-exhibition" aria-label="Selected Work">02</a><a href="#studio" aria-label="Studio">03</a><a href="#expertise" aria-label="Expertise">04</a><a href="#process" aria-label="Process">05</a>
    </nav>
</section>
    <div class="ref-work" id="selected-exhibition">
        <div class="ref-copy">
            <p class="ed-kicker" data-rail-node>Selected Work</p>
            <h2 id="selected-work-title">Digital Experiences<br> That <em>Matter.</em></h2>
            <p>A selection of our work, from immersive websites to interactive brand experiences.</p>
            <a class="ref-button" href="<?php echo esc_url(dan_page_url('work') ?: '#project-details'); ?>">View All Projects <span>↗</span></a>
        </div>
        <div class="ref-work-gallery">
            <?php get_template_part('editorial-work'); ?>
            <div class="ref-work-controls" role="group" aria-label="Browse projects" hidden>
                <button type="button" data-previous aria-label="Previous project">←</button>
                <button type="button" data-next aria-label="Next project">→</button>
            </div>
        </div>
    </div>
    <article class="project-detail ref-project-detail" id="project-details" aria-labelledby="project-detail-title" tabindex="-1">
        <p class="ed-kicker" id="project-detail-title" data-rail-node><span>01</span> / <?php echo esc_html($project['name']); ?></p>
        <p><?php echo esc_html($project['description']); ?></p>
    </article>
</section>
