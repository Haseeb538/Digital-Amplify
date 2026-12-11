<?php
$worlds = dan_creative_worlds();
$previews = ['ecosystem-installation', 'vanta-project', 'editorial-serein', 'editorial-meridian', 'editorial-offgrid'];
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
    <section class="studio-section ed-section" id="studio" aria-labelledby="studio-title">
        <p class="ed-kicker" data-rail-node><span>02</span> / Who we are</p>
        <h2 class="ed-title ed-mask" id="studio-title">
            <span><b>We don't follow</b></span>
            <span><b>the ordinary.</b></span>
            <span><b>We redefine it.</b></span>
        </h2>
        <div class="studio-split">
            <figure class="studio-image ed-reveal" data-parallax>
                <?php dan_editorial_image($studio_image ?: 'editorial-studio'); ?>
                <?php if (!$studio_image) { ?><figcaption>Generated studio concept</figcaption><?php } ?>
            </figure>
            <div class="studio-intro" id="studio-introduction">
                <p><?php echo esc_html(get_theme_mod('dan_studio_copy', 'An independent creative studio operating at the intersection of design, technology and imagination. We create meaningful digital experiences for brands that refuse to blend in.')); ?></p>
                <a class="ed-text-link" href="<?php echo esc_url($about_url); ?>">About the studio <span aria-hidden="true">↗</span></a>
            </div>
        </div>
    </section>

    <section class="expertise-section ed-section" id="expertise" aria-labelledby="expertise-title">
        <div class="ed-section-heading">
            <p class="ed-kicker" data-rail-node><span>03</span> / Our expertise</p>
            <h2 class="ed-title ed-mask" id="expertise-title"><span><b>Built to make</b></span><span><b>an impact.</b></span></h2>
        </div>
        <div class="expertise-list" data-expertise>
            <?php $index = 0; foreach ($worlds as $slug => [$title, $description]) { ?>
                <details class="expert-row" id="<?php echo esc_attr('service-' . $slug); ?>" data-expert>
                    <summary>
                        <span class="expert-number"><?php echo esc_html(sprintf('%02d', $index + 1)); ?></span>
                        <span><?php echo esc_html($title); ?></span><span class="expert-arrow" aria-hidden="true">↗</span>
                    </summary>
                    <div class="expert-body">
                        <?php dan_editorial_image($previews[$index], 'expert-image', '(max-width: 700px) 87vw, 340px'); ?>
                        <div>
                            <p id="<?php echo esc_attr('world-description-' . $slug); ?>"><?php echo esc_html($description); ?></p>
                            <?php if ($url = dan_service_url($slug)) { ?>
                                <a class="ed-text-link" href="<?php echo esc_url($url); ?>">Explore service <span aria-hidden="true">↗</span></a>
                            <?php } else { ?>
                                <a class="ed-text-link" href="#project-inquiry">Discuss this service <span aria-hidden="true">↗</span></a>
                            <?php } ?>
                        </div>
                    </div>
                </details>
            <?php $index++; } ?>
            <div class="expert-preview" aria-hidden="true" hidden>
                <img alt="" decoding="async"><p></p>
            </div>
        </div>
    </section>

    <section class="process-section ed-section" id="process" aria-labelledby="process-title">
        <div class="ed-section-heading">
            <p class="ed-kicker"><span>04</span> / Our process</p>
            <h2 class="ed-title ed-mask" id="process-title"><span><b>How we bring</b></span><span><b>ideas to life.</b></span></h2>
        </div>
        <div class="process-flow">
        <span class="process-rail-entry" data-rail-node aria-hidden="true"></span>
        <ol class="process-stages" data-process>
            <?php foreach (dan_editorial_stages() as $index => $stage) { ?>
                <li class="process-stage">
                    <div class="process-copy">
                        <span class="process-number" aria-hidden="true"><?php echo esc_html(sprintf('%02d', $index + 1)); ?></span>
                        <h3><?php echo esc_html($stage['title']); ?></h3>
                        <p><?php echo esc_html($stage['copy']); ?></p>
                    </div>
                    <span class="process-node" aria-hidden="true"></span>
                    <figure class="process-media"><?php dan_editorial_image($stage['image'], '', '(max-width: 700px) 82vw, 45vw'); ?></figure>
                </li>
            <?php } ?>
        </ol>
        </div>
    </section>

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
