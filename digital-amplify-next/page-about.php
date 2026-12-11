<?php
/**
 * Template Name: About Digital Amplify
 * Template Post Type: page
 */
get_header();
$principles = ['design' => 'Design', 'technology' => 'Technology', 'imagination' => 'Imagination'];
$steps = [
    'curiosity' => ['Curiosity', 'about-detail'],
    'collaboration' => ['Collaboration', 'editorial-studio'],
    'experimentation' => ['Experimentation', 'ecosystem-installation'],
    'execution' => ['Execution', 'vanta-project'],
];
$team = array_filter(get_posts([
    'post_type' => 'dan_team', 'post_status' => 'publish', 'numberposts' => -1,
    'orderby' => ['menu_order' => 'ASC', 'date' => 'DESC'],
]), static function (WP_Post $post): bool { return trim($post->post_title) !== ''; });
$contact = get_theme_mod('dan_project_url') ?: home_url('/#project-inquiry');
?>
<main id="main" class="about-page">
    <section class="about-hero" aria-labelledby="about-title">
        <picture class="about-hero-image">
            <source media="(max-width: 650px)" srcset="<?php echo esc_url(get_theme_file_uri('assets/media/about-hero-mobile.webp')); ?>">
            <img src="<?php echo esc_url(get_theme_file_uri('assets/media/about-hero.webp')); ?>" alt="" fetchpriority="high" decoding="async">
        </picture>
        <div class="about-hero-copy">
            <p class="ed-kicker"><span>Digital Amplify</span> / The studio</p>
            <h1 id="about-title"><span>Behind the</span><span>extraordinary.</span></h1>
            <p><?php echo esc_html(dan_about_copy('intro')); ?></p>
        </div>
        <a class="about-scroll" href="#about-story"><span aria-hidden="true">↓</span> Explore the studio</a>
    </section>

    <section id="about-story" class="ed-section about-story" aria-labelledby="about-story-title">
        <p class="ed-kicker"><span>01</span> / Our story</p>
        <h2 class="about-title ed-mask" id="about-story-title"><span><b>Ordinary was never</b></span><span><b>the objective.</b></span></h2>
        <div class="about-story-grid">
            <div class="about-story-copy">
                <p><?php echo esc_html(dan_about_copy('story')); ?></p>
                <?php while (have_posts()) { the_post(); if (trim(get_the_content()) !== '') { ?>
                    <div class="about-page-content"><?php the_content(); ?></div>
                <?php } } ?>
            </div>
            <figure class="about-story-image ed-reveal" data-parallax>
                <?php dan_editorial_image((int) get_theme_mod('dan_about_story_image') ?: 'about-detail'); ?>
            </figure>
        </div>
    </section>

    <section class="ed-section about-philosophy" aria-labelledby="philosophy-title">
        <p class="ed-kicker"><span>02</span> / Our philosophy</p>
        <h2 class="about-title ed-mask" id="philosophy-title"><span><b>Where ideas</b></span><span><b>come together.</b></span></h2>
        <div class="principle-layout" data-principles>
            <div class="principle-art">
                <svg viewBox="0 0 600 500" role="img" aria-label="Three paths converge around the studio sculpture" preserveAspectRatio="xMidYMid slice">
                    <path pathLength="1" d="M 0 94 C 176 94 156 270 300 250 C 407 234 390 86 600 86"/>
                    <path pathLength="1" d="M 0 254 C 186 254 205 310 300 250 C 436 162 479 254 600 254"/>
                    <path pathLength="1" d="M 0 424 C 195 424 207 251 300 250 C 434 247 433 424 600 424"/>
                </svg>
                <?php dan_editorial_image('about-detail', '', '(max-width: 650px) 95vw, 55vw'); ?>
            </div>
            <div class="principle-controls">
                <?php foreach ($principles as $key => $label) { ?>
                    <details data-principle>
                        <summary><?php echo esc_html($label); ?> <span aria-hidden="true">↗</span></summary>
                        <p><?php echo esc_html(dan_about_copy($key)); ?></p>
                    </details>
                <?php } ?>
            </div>
        </div>
    </section>

    <section class="ed-section about-purpose" aria-label="Mission and vision">
        <figure class="ed-reveal"><?php dan_editorial_image((int) get_theme_mod('dan_about_purpose_image') ?: 'about-detail'); ?></figure>
        <div class="about-purpose-copy">
            <?php foreach (['mission' => 'Mission', 'vision' => 'Vision'] as $key => $label) { ?>
                <article>
                    <p class="ed-kicker"><span><?php echo $key === 'mission' ? '01' : '02'; ?></span> / <?php echo esc_html($label); ?></p>
                    <h2 class="ed-mask"><span><b><?php echo esc_html(dan_about_copy($key)); ?></b></span></h2>
                </article>
            <?php } ?>
        </div>
    </section>

    <section class="ed-section about-capabilities" aria-labelledby="capabilities-title">
        <p class="ed-kicker"><span>03</span> / Creative capabilities</p>
        <h2 class="about-title ed-mask" id="capabilities-title"><span><b>What we</b></span><span><b>bring together.</b></span></h2>
        <ul>
            <?php $number = 0; foreach (dan_creative_worlds() as $slug => [$title, $description]) { ?>
                <li><a href="<?php echo esc_url(dan_service_url($slug)); ?>">
                    <span><?php echo esc_html(sprintf('%02d', ++$number)); ?></span>
                    <span><strong><?php echo esc_html($title); ?></strong><small><?php echo esc_html($description); ?></small></span>
                    <span aria-hidden="true">↗</span>
                </a></li>
            <?php } ?>
        </ul>
    </section>

    <?php if ($team) { ?>
        <section class="ed-section about-team" aria-labelledby="about-team-title">
            <p class="ed-kicker">Culture / Team</p>
            <h2 class="about-title" id="about-team-title"><span>The people</span><span>behind the work.</span></h2>
            <?php dan_editorial_image((int) get_theme_mod('dan_about_culture_image'), 'about-culture-image'); ?>
            <?php foreach ($team as $person) { ?>
                <article>
                    <?php if (has_post_thumbnail($person)) { echo get_the_post_thumbnail($person, 'large', ['loading' => 'lazy']); } ?>
                    <div>
                        <h3><?php echo esc_html($person->post_title); ?></h3>
                        <p><?php echo esc_html($person->post_excerpt); ?></p>
                        <?php echo wp_kses_post(wpautop($person->post_content)); ?>
                        <?php foreach (['linkedin' => 'LinkedIn', 'instagram' => 'Instagram', 'website' => 'Website'] as $key => $label) {
                            $link = get_post_meta($person->ID, '_dan_team_' . $key, true);
                            if ($link) { ?><a class="ed-text-link" href="<?php echo esc_url($link); ?>"><?php echo esc_html($label); ?> ↗</a><?php }
                        } ?>
                    </div>
                </article>
            <?php } ?>
        </section>
    <?php } ?>

    <section class="ed-section about-approach" aria-labelledby="approach-title">
        <p class="ed-kicker"><span>04</span> / Our approach</p>
        <h2 class="about-title ed-mask" id="approach-title"><span><b>From questions</b></span><span><b>to execution.</b></span></h2>
        <div class="process-flow">
            <ol class="process-stages" data-process>
                <?php $number = 0; foreach ($steps as $key => [$title, $artwork]) { ?>
                    <li class="process-stage">
                        <div class="process-copy">
                            <span class="process-number" aria-hidden="true"><?php echo esc_html(sprintf('%02d', ++$number)); ?></span>
                            <h3><?php echo esc_html($title); ?></h3><p><?php echo esc_html(dan_about_copy($key)); ?></p>
                        </div>
                        <span class="process-node" aria-hidden="true"></span>
                        <figure class="process-media"><?php dan_editorial_image((int) get_theme_mod('dan_about_' . $key . '_image') ?: $artwork, '', '(max-width: 700px) 82vw, 45vw'); ?></figure>
                    </li>
                <?php } ?>
            </ol>
        </div>
    </section>

    <section class="ed-section about-close" aria-labelledby="about-close-title" data-contact>
        <div class="contact-lead">
            <div><p class="ed-kicker">Have something in mind?</p>
                <h2 class="ed-title ed-mask" id="about-close-title"><span><b>Let's make</b></span><span><b>something</b></span><span><b>extraordinary.</b></span></h2>
            </div>
            <a class="contact-cta" data-magnetic href="<?php echo esc_url($contact); ?>">Start a Project <span aria-hidden="true">↗</span></a>
        </div>
    </section>
</main>
<?php get_footer(); ?>
