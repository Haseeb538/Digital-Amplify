<?php
/**
 * Template Name: Beyond the Screen
 * Template Post Type: page
 */
get_header();
$fields = dan_experience_fields();
$copy = static function (string $key) use ($fields): void { echo esc_html(dan_experience_copy($key, $fields)); };
$hero = wp_get_attachment_image_url((int) get_theme_mod('dan_exp_hero_image'), 'full');
$contact = get_theme_mod('dan_exp_cta_url') ?: get_theme_mod('dan_project_url') ?: home_url('/#project-inquiry');
$feature = get_theme_mod('dan_exp_feature_url') ?: '#experience-project-detail';
?>
<main id="main" class="experience-page" data-experience>
    <section class="exp-hero" aria-labelledby="experience-title">
        <picture class="exp-hero-image">
            <?php if (!$hero) { ?><source media="(max-width: 650px)" srcset="<?php echo esc_url(get_theme_file_uri('assets/media/experience-hero-mobile.webp')); ?>"><?php } ?>
            <img src="<?php echo esc_url($hero ?: get_theme_file_uri('assets/media/experience-hero.webp')); ?>" alt="" fetchpriority="high" decoding="async">
        </picture>
        <div class="exp-hero-copy">
            <p class="ed-kicker"><span>01</span> / Creative Digital Experiences</p>
            <h1 id="experience-title"><span><?php $copy('hero_first'); ?></span><span><?php $copy('hero_second'); ?></span></h1>
            <p><?php $copy('intro'); ?></p>
        </div>
        <a class="exp-enter" href="#experience-lab"><span aria-hidden="true">↓</span> Enter the Experience</a>
    </section>
    <section class="ed-section experience-lab" id="experience-lab" aria-labelledby="lab-title" tabindex="-1">
        <div class="exp-lab-heading"><div><p class="ed-kicker"><span>02</span> / Play with the medium</p><h2 class="exp-title" id="lab-title">Experience Lab<span>.</span></h2></div></div>
        <div class="exp-lab-grid">
            <figure class="exp-lab-view" tabindex="0" aria-label="Interactive sculpture" aria-describedby="lab-instructions" data-lab-view>
                <?php dan_editorial_image('experience-technology'); ?>
                <canvas class="exp-canvas" aria-hidden="true" hidden></canvas>
            </figure>
            <div class="exp-lab-controls" data-lab-controls hidden>
                <p id="lab-instructions">Drag to rotate. On touch, swipe sideways. With a keyboard, focus the sculpture and use the arrow keys.</p>
                <label>Form <select data-lab-form><option value="sculpture">Abstract sculpture</option><option value="orb">Orb</option><option value="particles">Particle transformation</option></select></label>
                <label>Material <select data-lab-material><option value="chrome">Polished chrome</option><option value="titanium">Brushed titanium</option><option value="orange">Orange metallic finish</option></select></label>
                <label>Lighting <select data-lab-light><option value="warm">Cinematic orange</option><option value="blue">Cool blue</option><option value="neutral">Neutral studio</option></select></label>
                <label>Zoom <input data-lab-zoom type="range" min="0.75" max="1.5" step="0.05" value="1"></label>
                <label>Animation speed <input data-lab-speed type="range" min="0.25" max="2" step="0.25" value="1"></label>
                <div><button data-lab-play type="button">Pause rotation</button><button data-lab-reset type="button">Reset</button></div>
            </div>
            <p data-lab-fallback class="exp-lab-note">Still study. The interactive controls appear when WebGL is available.</p>
        </div>
        <?php while (have_posts()) { the_post(); if (trim(get_the_content()) !== '') { ?>
            <div class="exp-original-content"><?php the_content(); ?></div>
        <?php } } ?>
    </section>
    <section class="ed-section exp-capabilities" aria-labelledby="experience-capabilities">
        <p class="ed-kicker"><span>03</span> / What we create</p><h2 class="exp-title" id="experience-capabilities">Beyond the interface<span>.</span></h2>
        <?php $i = 0; foreach (dan_experience_capabilities() as $key => [$title]) { ?>
            <article>
                <div><p class="ed-kicker"><span><?php echo esc_html(sprintf('%02d', ++$i)); ?></span></p><h3><?php echo esc_html($title); ?></h3><p><?php $copy($key); ?></p></div>
                <figure class="ed-reveal"><?php dan_editorial_image('experience-' . $key); ?><figcaption>Concept demonstration</figcaption></figure>
            </article>
        <?php } ?>
    </section>
    <section class="ed-section exp-story" aria-labelledby="experience-story">
        <p class="ed-kicker"><span>04</span> / From concept to interaction</p>
        <h2 class="exp-title" id="experience-story">Ideas take form<span>.</span></h2>
        <div class="process-flow">
            <ol class="process-stages" data-process>
                <?php foreach ([
                    ['Imagine', 'Start with an outline. Find the gesture, silhouette and rhythm.', 'experience-technology'],
                    ['Experiment', 'Try the idea in motion. Test the materials, light and interaction.', 'experience-interactive'],
                    ['Experience', 'Combine the details into an experience people can explore.', 'experience-installations'],
                ] as $i => [$title, $text, $art]) { ?>
                    <li class="process-stage"><div class="process-copy"><span class="process-number"><?php echo esc_html(sprintf('%02d', $i + 1)); ?></span><h3><?php echo esc_html($title); ?></h3><p><?php echo esc_html($text); ?></p></div>
                        <span class="process-node" aria-hidden="true"></span><figure class="process-media" data-experience-stage="<?php echo esc_attr((string) $i); ?>"><?php dan_editorial_image($art); ?></figure>
                    </li>
                <?php } ?>
            </ol>
        </div>
    </section>
    <section class="ed-section exp-feature" aria-labelledby="experience-feature">
        <p class="ed-kicker"><span>05</span> / Featured concept study</p><h2 class="exp-title" id="experience-feature"><?php $copy('feature_name'); ?><span>.</span></h2>
        <figure class="ed-reveal"><?php dan_editorial_image((int) get_theme_mod('dan_exp_feature_image') ?: 'experience-installations'); ?></figure>
        <a class="ed-text-link" href="<?php echo esc_url($feature); ?>">Explore project details <span aria-hidden="true">↗</span></a>
        <div class="exp-detail" id="experience-project-detail" tabindex="-1"><h3>Project details</h3><p><?php $copy('feature_copy'); ?></p><p><?php $copy('feature_tools'); ?></p><a class="ed-text-link" href="#experience-lab">Try the Experience Lab ↑</a></div>
    </section>
    <section class="ed-section exp-information" aria-label="Technology and frequently asked questions">
        <div><p class="ed-kicker"><span>06</span> / Technology</p><h2>Built for the browser.</h2><p><?php $copy('tech'); ?></p></div>
        <div><p class="ed-kicker"><span>07</span> / FAQ</p><h2>Good questions.</h2>
            <?php foreach (dan_experience_faq() as $i => $entry) { ?><details><summary><?php $copy('question_' . $i); ?></summary><p><?php $copy('answer_' . $i); ?></p></details><?php } ?>
        </div>
    </section>
    <section class="ed-section exp-related" aria-labelledby="exp-related-title">
        <p class="ed-kicker">Explore more</p><h2 id="exp-related-title">Related services.</h2>
        <?php foreach (dan_creative_worlds() as $slug => [$title]) {
            if ($slug === 'creative-digital-experiences') continue;
            $link = get_theme_mod('dan_exp_related_' . $slug) ?: dan_service_url($slug);
        ?><a href="<?php echo esc_url($link); ?>"><?php echo esc_html($title); ?><span aria-hidden="true">↗</span></a><?php } ?>
    </section>
    <section class="ed-section exp-close" aria-labelledby="exp-close-title" data-contact>
        <div class="contact-lead"><div><p class="ed-kicker">Digital Amplify / Start a conversation</p><h2 class="ed-title ed-mask" id="exp-close-title"><span><b><?php $copy('cta_first'); ?></b></span><span><b><?php $copy('cta_second'); ?></b></span></h2></div>
        <a class="contact-cta" data-magnetic href="<?php echo esc_url($contact); ?>"><?php $copy('cta_label'); ?> <span aria-hidden="true">↗</span></a></div>
    </section>
</main>
<?php get_footer(); ?>
