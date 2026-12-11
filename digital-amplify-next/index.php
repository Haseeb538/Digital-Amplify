<?php get_header(); ?>
<main class="content" id="main">
    <?php if (have_posts()) {
        while (have_posts()) {
            the_post(); ?>
            <article <?php post_class(); ?>>
                <h1><?php the_title(); ?></h1>
                <?php is_singular() ? the_content() : the_excerpt(); ?>
            </article>
        <?php }
        the_posts_pagination();
    } else { ?>
        <p><?php esc_html_e('No content found.', 'digital-amplify-next'); ?></p>
    <?php } ?>
</main>
<?php get_footer(); ?>
