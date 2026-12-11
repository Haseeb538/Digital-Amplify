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
<header class="site-header">
    <?php dan_brand(); ?>
    <nav class="site-nav" aria-label="Primary navigation">
        <?php if (has_nav_menu('primary')) {
            wp_nav_menu(['theme_location' => 'primary', 'container' => false, 'depth' => 1]);
        } else { ?>
            <ul>
                <?php foreach (['work' => 'Work', 'studio' => 'Studio', 'services' => 'Expertise'] as $slug => $label) {
                    $url = dan_page_url($slug); ?>
                    <li><?php if ($url) { ?><a href="<?php echo esc_url($url); ?>"><?php echo esc_html($label); ?></a>
                    <?php } else { ?><span aria-disabled="true"><?php echo esc_html($label); ?></span><?php } ?></li>
                <?php } ?>
            </ul>
        <?php } ?>
    </nav>
    <?php $project = get_theme_mod('dan_project_url') ?: dan_page_url('contact'); ?>
    <?php if ($project) { ?>
        <a class="project-link" href="<?php echo esc_url($project); ?>">Start a Project <span aria-hidden="true">↗</span></a>
    <?php } else { ?>
        <span class="project-link" aria-disabled="true">Start a Project <span aria-hidden="true">↗</span></span>
    <?php } ?>
</header>
