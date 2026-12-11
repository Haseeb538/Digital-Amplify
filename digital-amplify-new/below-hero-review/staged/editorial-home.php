<?php
$worlds = dan_creative_worlds();
$previews = ['services-experience', 'services-web', 'services-brand', 'services-motion', 'services-growth'];
$studio_image = (int) get_theme_mod('dan_studio_image');
$about_url = get_theme_mod('dan_studio_url') ?: dan_page_url('studio') ?: '#studio-introduction';
$stories = array_values(array_filter(get_posts([
    'post_type' => 'dan_testimonial', 'post_status' => 'publish', 'numberposts' => -1,
    'orderby' => ['menu_order' => 'ASC', 'date' => 'DESC'],
]), static function (WP_Post $post): bool {
    return trim(wp_strip_all_tags($post->post_content)) !== '' && trim($post->post_title) !== '';
}));
?>
<div class="editorial-home">
<div class="ref-body">
<section class="ref-split ref-studio" id="studio" aria-labelledby="studio-title">
    <figure class="studio-image ref-art">
        <?php dan_editorial_image($studio_image ?: 'editorial-studio'); ?>
        <?php if (!$studio_image) { ?><figcaption>Studio concept artwork</figcaption><?php } ?>
    </figure>
    <div class="ref-copy" id="studio-introduction">
        <p class="ed-kicker" data-rail-node>Our Studio</p>
        <h2 id="studio-title">The Studio Behind<br> the <em>Experience.</em></h2>
        <p><?php echo esc_html(get_theme_mod('dan_studio_copy', 'An independent creative studio working at the intersection of design, technology and storytelling.')); ?></p>
        <ul class="ref-disciplines"><li><span>◇</span>Creative Minds</li><li><span>◎</span>Integrated Approach</li><li><span>↗</span>Real Impact</li></ul>
        <a class="ref-button" href="<?php echo esc_url($about_url); ?>">More About Us <span>↗</span></a>
    </div>
</section>
<section class="ref-expertise" id="expertise" aria-labelledby="expertise-title">
    <div class="ref-copy">
        <p class="ed-kicker" data-rail-node>Our Expertise</p>
        <h2 id="expertise-title">Five Disciplines.<br> One Connected <em>Ecosystem.</em></h2>
        <p>A complete creative toolkit to build, launch and grow extraordinary brand experiences.</p>
    </div>
    <div class="ref-services">
        <?php $index = 0; foreach ($worlds as $slug => [$title, $description]) { ?>
            <article id="<?php echo esc_attr('service-' . $slug); ?>" class="ref-service">
                <?php dan_editorial_image($previews[$index], '', '(max-width: 650px) 48vw, 19vw'); ?>
                <a href="<?php echo esc_url(dan_service_url($slug) ?: '#project-inquiry'); ?>" aria-describedby="<?php echo esc_attr('ref-service-desc-' . $index); ?>">
                    <span><?php echo esc_html(sprintf('%02d', $index + 1)); ?></span>
                    <strong><?php echo esc_html($title); ?> <i aria-hidden="true">↗</i></strong>
                </a>
                <span class="screen-reader-text" id="<?php echo esc_attr('ref-service-desc-' . $index); ?>"><?php echo esc_html($description); ?></span>
            </article>
        <?php $index++; } ?>
    </div>
</section>
<section class="ref-process" id="process" aria-labelledby="process-title">
    <figure class="ref-art"><?php dan_editorial_image('ecosystem-sphere', '', '(max-width: 650px) 100vw, 28vw'); ?></figure>
    <div class="ref-copy">
        <p class="ed-kicker">Our Process</p>
        <h2 id="process-title">From Imagination<br> to <em>Impact.</em></h2>
        <p>A creative process that turns bold ideas into meaningful digital experiences.</p>
    </div>
    <ol class="ref-process-steps">
        <?php foreach (dan_editorial_stages() as $index => $stage) { ?>
            <li class="ref-step">
                <span><?php echo esc_html(sprintf('%02d', $index + 1)); ?></span>
                <span class="process-node" aria-hidden="true"></span>
                <h3><?php echo esc_html($stage['title']); ?></h3>
                <p><?php echo esc_html($stage['copy']); ?></p>
            </li>
        <?php } ?>
    </ol>
</section>
</div>

    <?php if ($stories) { ?>
        <section class="story-section ed-section" id="client-stories" aria-labelledby="stories-title" data-stories>
            <p class="ed-kicker"><span>05</span> / Client stories</p>
            <h2 id="stories-title" class="screen-reader-text">Client stories</h2>
            <?php foreach ($stories as $story) { ?>
                <figure class="story">
                    <blockquote><?php echo wp_kses_post(wpautop($story->post_content)); ?></blockquote>
                    <figcaption>
                        <?php if (has_post_thumbnail($story)) { echo get_the_post_thumbnail($story, 'thumbnail', ['loading' => 'lazy']); } ?>
                        <span><strong><?php echo esc_html($story->post_title); ?></strong>
                        <?php if ($story->post_excerpt) { ?><span><?php echo esc_html($story->post_excerpt); ?></span><?php } ?></span>
                    </figcaption>
                </figure>
            <?php } ?>
            <?php if (count($stories) > 1) { ?>
                <div class="story-navigation" hidden>
                    <button type="button" data-story-prev aria-label="Previous quote">←</button>
                    <span data-story-count aria-live="polite"></span>
                    <button type="button" data-story-next aria-label="Next quote">→</button>
                </div>
            <?php } ?>
        </section>
    <?php } ?>

    <?php get_template_part('editorial-contact'); ?>
</div>
