<?php
defined('ABSPATH') || exit;
$projects = dan_premium_projects();
$services = dan_creative_worlds();
$groups = array_unique(array_column($projects, 'group'));
$inquiry = get_theme_mod('dan_project_url') ?: home_url('/#project-inquiry');
get_header();
?>
<main class="ds premium-portfolio" id="main">
    <nav class="ds-wrap ds-crumb" aria-label="Breadcrumb"><ol><li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li><li aria-current="page">Portfolio</li></ol></nav>
    <section class="ds-wrap ps-portfolio-hero">
        <div><p class="ds-kicker">Selected work</p><h1><?php echo esc_html(get_theme_mod('dan_portfolio_headline') ?: 'Ideas Made Real.'); ?></h1></div>
        <div><p class="ps-intro"><?php echo esc_html(get_theme_mod('dan_portfolio_intro') ?: 'Projects and concept studies across digital experiences, visual identity and motion.'); ?></p>
            <?php if (have_posts()) { the_post(); the_content(); } ?></div>
    </section>
    <section class="ds-wrap ds-section ps-portfolio-gallery" id="portfolio-projects" data-project-gallery>
        <div class="ps-controls" aria-label="Filter portfolio projects">
            <button type="button" data-project-filter="all" aria-pressed="true">All projects</button>
            <?php foreach ($groups as $group) { ?><button type="button" data-project-filter="<?php echo esc_attr($group); ?>" aria-pressed="false"><?php echo esc_html($services[$group][0]); ?></button><?php } ?>
        </div>
        <div class="ps-projects">
        <?php foreach ($projects as $i => $item) { ?>
            <article class="ps-project" id="<?php echo esc_attr($item['id']); ?>" data-project-group="<?php echo esc_attr($item['group']); ?>">
                <a class="ps-project-image" href="<?php echo esc_url($item['link'] ?: '#' . $item['id'] . '-details'); ?>" aria-label="<?php echo esc_attr('Explore ' . $item['title']); ?>">
                    <?php dan_premium_project_image($item, $i === 0); ?>
                </a>
                <div class="ps-project-caption"><div>
                    <p class="ds-kicker"><?php echo esc_html($item['concept'] ? 'Concept study · ' . $item['type'] : $item['type']); ?></p>
                    <h2><?php echo esc_html($item['title']); ?></h2></div>
                    <?php if ($item['link']) { ?><a class="ds-link" href="<?php echo esc_url($item['link']); ?>">View project ↗</a>
                    <?php } else { ?><a class="ds-link" href="<?php echo esc_url('#' . $item['id'] . '-details'); ?>">View project ↘</a><?php } ?>
                </div>
                <div class="ps-project-details" id="<?php echo esc_attr($item['id'] . '-details'); ?>"><p><?php echo esc_html($item['summary']); ?></p>
                    <?php if ($item['video']) { ?><video controls playsinline preload="none" src="<?php echo esc_url($item['video']); ?>" aria-label="<?php echo esc_attr($item['title'] . ' project video'); ?>"></video><?php } ?>
                </div>
            </article>
        <?php } ?>
        </div>
    </section>
    <section class="ds-close"><div class="ds-wrap ds-split"><div><p class="ds-kicker">Project inquiry</p><h2><?php echo esc_html(get_theme_mod('dan_portfolio_cta') ?: 'Let’s make your next idea real.'); ?></h2></div>
        <a class="ds-button" href="<?php echo esc_url($inquiry); ?>">Start a Project <span aria-hidden="true">↗</span></a></div></section>
</main>
<?php get_footer(); ?>

