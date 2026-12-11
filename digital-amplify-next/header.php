<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header" id="site-top">
    <?php dan_brand(); ?>
    <button class="nav-toggle" type="button" aria-controls="primary-navigation" aria-expanded="false" hidden>Menu</button>
    <nav id="primary-navigation" class="site-nav" aria-label="Primary navigation">
        <?php dan_primary_navigation(); ?>
        <a class="mobile-project-link" href="<?php echo esc_url(get_theme_mod('dan_project_url') ?: home_url('/#project-inquiry')); ?>">Start a Project <span aria-hidden="true">↗</span></a>
    </nav>
    <?php $project = get_theme_mod('dan_project_url') ?: home_url('/#project-inquiry'); ?>
    <?php if ($project) { ?>
        <a class="project-link" href="<?php echo esc_url($project); ?>">Start a Project <span aria-hidden="true">↗</span></a>
    <?php } else { ?>
        <span class="project-link" aria-disabled="true">Start a Project <span aria-hidden="true">↗</span></span>
    <?php } ?>
</header>
