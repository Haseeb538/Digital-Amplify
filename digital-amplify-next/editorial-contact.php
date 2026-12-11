<?php
$notice = dan_inquiry_notice();
$errors = $notice['errors'] ?? [];
$messages = [
    'accepted' => 'Your inquiry was accepted for sending. Delivery to the recipient’s inbox has not been confirmed by this page.',
    'invalid' => 'Review the fields below and resubmit your inquiry.',
    'expired' => 'The form session expired. Please submit again from this page.',
    'rejected' => 'The submission was rejected. Please use the visible form fields.',
    'limited' => 'Too many submissions. Please wait a few minutes before trying again.',
    'unavailable' => 'Email sending is not configured. Your inquiry was not sent.',
    'mail_failed' => 'The mail service could not accept your inquiry. Please try again later.',
];
$email = dan_contact_email();
$phone = (string) get_theme_mod('dan_contact_phone');
$telephone = preg_replace('/[^0-9+]/', '', $phone);
$attributes = static function (string $id) use ($errors): void {
    if (isset($errors[$id])) {
        echo ' aria-invalid="true" aria-describedby="' . esc_attr($id . '-error') . '"';
    }
};
$field_error = static function (string $id) use ($errors): void {
    if (isset($errors[$id])) {
        echo '<small class="field-error" id="' . esc_attr($id . '-error') . '">' . esc_html($errors[$id]) . '</small>';
    }
};
?>
<section class="contact-section ed-section" id="contact" aria-labelledby="contact-title" data-contact>
    <div class="contact-lead">
        <span class="contact-rail-node" data-rail-node aria-hidden="true"></span>
        <div>
            <p class="ed-kicker">Project Inquiry</p>
            <h2 class="ed-title ed-mask" id="contact-title">
                <span><b>Let's Create</b></span><span><b>What's Next.</b></span>
            </h2>
            <p class="ref-inquiry-intro">Have a project in mind? Tell us about it and let’s explore what we can create together.</p>
        </div>
        <a class="contact-cta" href="#project-inquiry" data-magnetic>Start a Project <span aria-hidden="true">↗</span></a>
    </div>
    <div class="contact-grid">

        <div class="contact-info">
            <h3>Project inquiry</h3>
            <?php if ($email) { ?><a href="mailto:<?php echo esc_attr($email); ?>"><?php echo esc_html($email); ?></a><?php } ?>
            <?php if ($telephone) { ?><a href="tel:<?php echo esc_attr($telephone); ?>"><?php echo esc_html($phone); ?></a><?php } ?>
        </div>
        <form class="project-inquiry" id="project-inquiry" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
            <input type="hidden" name="action" value="dan_inquiry">
            <?php wp_nonce_field('dan_inquiry', 'dan_inquiry_nonce', false); ?>
            <div class="inquiry-trap" hidden aria-hidden="true"><label>Website reference<input name="website_reference" tabindex="-1" autocomplete="off"></label></div>
            <div id="inquiry-status" tabindex="-1">
                <?php if (isset($messages[$notice['status'] ?? ''])) { ?>
                    <div class="inquiry-notice" role="<?php echo ($notice['status'] === 'accepted') ? 'status' : 'alert'; ?>">
                        <p><?php echo esc_html($messages[$notice['status']]); ?></p>
                        <?php if ($errors) { ?><ul><?php foreach ($errors as $id => $message) { ?>
                            <li><a href="#<?php echo esc_attr($id); ?>"><?php echo esc_html($message); ?></a></li>
                        <?php } ?></ul><?php } ?>
                    </div>
                <?php } elseif (!dan_inquiry_recipient()) { ?>
                    <p class="inquiry-notice">Email sending is not configured. Inquiries cannot be sent from this form yet.</p>
                <?php } ?>
            </div>
            <label for="project-name">Name <span aria-hidden="true">*</span>
                <input id="project-name" name="project_name" autocomplete="name" required maxlength="120"<?php $attributes('project-name'); ?>>
                <?php $field_error('project-name'); ?>
            </label>
            <label for="project-email">Email <span aria-hidden="true">*</span>
                <input id="project-email" name="project_email" type="email" autocomplete="email" required maxlength="254"<?php $attributes('project-email'); ?>>
                <?php $field_error('project-email'); ?>
            </label>
            <label for="project-company">Company
                <input id="project-company" name="project_company" autocomplete="organization" maxlength="150"<?php $attributes('project-company'); ?>>
                <?php $field_error('project-company'); ?>
            </label>
            <label for="project-budget">Estimated budget <span aria-hidden="true">*</span>
                <select id="project-budget" name="project_budget" required<?php $attributes('project-budget'); ?>>
                    <option value="">Select a range</option>
                    <?php foreach (dan_inquiry_budgets() as $value => $label) { ?><option value="<?php echo esc_attr($value); ?>"><?php echo esc_html($label); ?></option><?php } ?>
                </select>
                <?php $field_error('project-budget'); ?>
            </label>
            <fieldset id="project-services"<?php $attributes('project-services'); ?>>
                <legend>Required services <span class="inquiry-instruction">(choose at least one)</span></legend>
                <div class="inquiry-services">
                <?php foreach (dan_creative_worlds() as $slug => [$title]) { ?>
                    <label><input type="checkbox" name="project_services[]" value="<?php echo esc_attr($slug); ?>"> <?php echo esc_html($title); ?></label>
                <?php } ?>
                </div>
                <?php $field_error('project-services'); ?>
            </fieldset>
            <label class="project-description" for="project-description">Project description <span aria-hidden="true">*</span>
                <textarea id="project-description" name="project_description" rows="4" required minlength="20" maxlength="4000"<?php $attributes('project-description'); ?>></textarea>
                <?php $field_error('project-description'); ?>
            </label>
            <button class="inquiry-submit" type="submit">Send inquiry <span aria-hidden="true">↗</span></button>
        </form>
    </div>
</section>
