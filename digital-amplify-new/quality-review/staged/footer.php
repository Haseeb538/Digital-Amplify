<?php
$email = dan_contact_email();
$phone = (string) get_theme_mod('dan_contact_phone');
$telephone = preg_replace('/[^0-9+]/', '', $phone);
$social = dan_social_links();
?>
<footer class="editorial-footer">
    <div class="footer-primary">
        <?php dan_brand(); ?>
        <nav aria-label="Footer navigation">
            <a href="<?php echo esc_url(home_url('/#selected-work')); ?>">Work</a>
            <a href="<?php echo esc_url(dan_page_url('studio') ?: home_url('/#studio')); ?>">Studio</a>
            <a href="<?php echo esc_url(dan_page_url('services') ?: home_url('/#expertise')); ?>">Expertise</a>
            <a href="<?php echo esc_url(home_url('/#contact')); ?>">Contact</a>
        </nav>
        <a class="footer-top" href="#site-top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
    <div class="footer-secondary">
        <nav aria-label="Service links">
            <?php foreach (dan_creative_worlds() as $slug => [$title]) { ?>
                <a href="<?php echo esc_url(dan_service_url($slug)); ?>"><?php echo esc_html($title); ?></a>
            <?php } ?>
        </nav>
        <?php if ($social || $email || $telephone) { ?>
            <div class="footer-contact">
                <?php if ($email) { ?><a href="mailto:<?php echo esc_attr($email); ?>"><?php echo esc_html($email); ?></a><?php } ?>
                <?php if ($telephone) { ?><a href="tel:<?php echo esc_attr($telephone); ?>"><?php echo esc_html($phone); ?></a><?php } ?>
                <?php foreach ($social as $label => $url) { ?><a href="<?php echo esc_url($url); ?>"><?php echo esc_html($label); ?></a><?php } ?>
            </div>
        <?php } ?>
        <small>© <?php echo esc_html(wp_date('Y')); ?> Digital Amplify</small>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
