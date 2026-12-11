<?php
get_header();
$project = dan_featured_project();
$showreel = wp_get_attachment_url((int) get_theme_mod('dan_showreel'));
$poster = wp_get_attachment_image_url((int) get_theme_mod('dan_poster'), 'full');
?>
<main id="main">
    <div class="unbound" data-unbound data-project-image="<?php echo esc_url($project['image']); ?>" data-project-name="<?php echo esc_attr($project['name']); ?>">
        <div class="unbound-journey">
            <section class="unbound-stage" aria-label="Digital Amplify UNBOUND cinematic introduction">
                <div class="unbound-visual" aria-hidden="true">
                    <?php if ($poster) { ?>
                        <img class="unbound-poster" src="<?php echo esc_url($poster); ?>" alt="" fetchpriority="high">
                    <?php } ?>
                </div>
                <div class="unbound-copy">
                    <p class="unbound-chapter">01 / THE AWAKENING</p>
                    <h1><?php echo esc_html(get_theme_mod('dan_headline_first', 'Beyond the')); ?><br><em><?php echo esc_html(get_theme_mod('dan_headline_second', 'Ordinary.')); ?></em></h1>
                    <p class="unbound-summary"><?php echo esc_html(get_theme_mod('dan_description', 'Design, technology and imagination, set in motion.')); ?></p>
                    <?php if ($showreel) { ?>
                        <a class="reel" href="<?php echo esc_url($showreel); ?>" data-showreel>Watch Showreel</a>
                        <dialog class="showreel">
                            <form method="dialog"><button aria-label="Close showreel">×</button></form>
                            <video controls playsinline preload="none" aria-label="Digital Amplify showreel"></video>
                        </dialog>
                    <?php } ?>
                </div>
                <div class="unbound-bar">
                    <a href="#selected-work">Skip cinematic intro</a>
                    <span class="unbound-prompt">↓ &nbsp; Scroll to travel</span>
                    <progress max="1" value="0" aria-label="Journey progress"></progress>
                    <label>Quality <select><option>High</option><option selected>Balanced</option><option>Performance</option></select></label>
                    <button type="button" data-unbound-sound aria-pressed="false">Sound off</button>
                </div>
            </section>
        </div>
    </div>
    <div class="editorial-continuum" data-editorial-route>
        <svg class="editorial-route" aria-hidden="true" focusable="false"><path/><path/></svg>
    <?php get_template_part('portfolio-panel', null, ['project' => $project]); ?>
    <?php get_template_part('editorial-home'); ?>
    </div>
</main>
<?php get_footer(); ?>
