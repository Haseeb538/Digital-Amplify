<?php
defined('ABSPATH') || exit;

function dan_inquiry_budgets(): array
{
    return [
        'undecided' => 'Still deciding',
        'under-5k' => 'Under USD 5,000',
        '5k-15k' => 'USD 5,000–15,000',
        '15k-35k' => 'USD 15,000–35,000',
        '35k-plus' => 'USD 35,000+',
    ];
}

function dan_inquiry_recipient(): string
{
    $recipient = sanitize_email((string) get_theme_mod('dan_inquiry_recipient'));
    return get_theme_mod('dan_inquiry_enabled') && is_email($recipient) ? $recipient : '';
}

function dan_inquiry_redirect(string $status, array $errors = []): void
{
    $token = wp_generate_password(32, false, false);
    set_transient('dan_inquiry_notice_' . $token, ['status' => $status, 'errors' => $errors], 5 * MINUTE_IN_SECONDS);
    wp_safe_redirect(add_query_arg('inquiry', $token, home_url('/')) . '#inquiry-status', 303);
    exit;
}

function dan_inquiry_notice(): array
{
    $token = $_GET['inquiry'] ?? '';
    if (!is_string($token) || !preg_match('/^[A-Za-z0-9]{32}$/D', $token)) {
        return [];
    }
    $notice = get_transient('dan_inquiry_notice_' . $token);
    if (is_array($notice)) {
        delete_transient('dan_inquiry_notice_' . $token);
        return $notice;
    }
    return [];
}

add_action('template_redirect', static function (): void {
    if (is_front_page() && isset($_GET['inquiry'])) {
        nocache_headers();
        header('Referrer-Policy: same-origin');
    }
});

function dan_handle_inquiry(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        status_header(405);
        header('Allow: POST');
        exit;
    }
    $get = static function (string $key): string {
        $value = $_POST[$key] ?? '';
        return is_string($value) ? wp_unslash($value) : '';
    };
    $nonce = sanitize_text_field($get('dan_inquiry_nonce'));
    if (!wp_verify_nonce($nonce, 'dan_inquiry')) {
        dan_inquiry_redirect('expired');
    }
    if (!empty($_POST['website_reference'])) {
        dan_inquiry_redirect('rejected');
    }

    $ip = filter_var($_SERVER['REMOTE_ADDR'] ?? '', FILTER_VALIDATE_IP) ?: 'unknown';
    $limit = 'dan_inquiry_rate_' . substr(hash_hmac('sha256', $ip, wp_salt('nonce')), 0, 32);
    $attempts = (int) get_transient($limit);
    if ($attempts >= 6) {
        dan_inquiry_redirect('limited');
    }
    set_transient($limit, $attempts + 1, 10 * MINUTE_IN_SECONDS);

    $name = sanitize_text_field($get('project_name'));
    $email = sanitize_email($get('project_email'));
    $company = sanitize_text_field($get('project_company'));
    $budget = sanitize_key($get('project_budget'));
    $description = sanitize_textarea_field($get('project_description'));

    $options = dan_creative_worlds();
    $service_input = $_POST['project_services'] ?? [];
    $services = is_array($service_input) && count($service_input) <= count($options)
        ? array_values(array_unique(array_map('sanitize_key', array_filter(wp_unslash($service_input), 'is_string')))) : [];
    $service_names = [];
    foreach ($services as $service) {
        if (isset($options[$service])) {
            $service_names[] = $options[$service][0];
        }
    }

    $errors = [];
    if ($name === '' || strlen($name) > 120) {
        $errors['project-name'] = 'Enter your name in 120 characters or fewer.';
    }
    if (!is_email($email) || strlen($get('project_email')) > 254) {
        $errors['project-email'] = 'Enter a valid email address.';
    }
    if (strlen($company) > 150) {
        $errors['project-company'] = 'Enter a company name in 150 characters or fewer.';
    }
    if (!$service_names || count($service_names) !== count($services)) {
        $errors['project-services'] = 'Choose at least one listed service.';
    }
    if (!isset(dan_inquiry_budgets()[$budget])) {
        $errors['project-budget'] = 'Choose an estimated budget.';
    }
    if (strlen($description) < 20 || strlen($description) > 4000) {
        $errors['project-description'] = 'Describe the project in 20 to 4,000 characters.';
    }
    if ($errors) {
        dan_inquiry_redirect('invalid', $errors);
    }

    $recipient = dan_inquiry_recipient();
    if (!$recipient) {
        dan_inquiry_redirect('unavailable');
    }
    $message = sprintf(
        "Name: %s\nEmail: %s\nCompany: %s\nServices: %s\nEstimated budget: %s\n\n%s",
        $name, $email, $company ?: '—', implode(', ', $service_names), dan_inquiry_budgets()[$budget], $description
    );
    $sent = wp_mail($recipient, 'Digital Amplify project inquiry', $message, ['Reply-To: ' . $email]);
    dan_inquiry_redirect($sent ? 'accepted' : 'mail_failed');
}

add_action('admin_post_dan_inquiry', 'dan_handle_inquiry');
add_action('admin_post_nopriv_dan_inquiry', 'dan_handle_inquiry');
