<?php
defined('ABSPATH') || exit;

function dan_add_primary_page(int $menu, WP_Post $page, string $label = ''): void
{
    if ($page->post_status !== 'publish' || $page->post_type !== 'page' || $page->post_password) {
        return;
    }
    $url = untrailingslashit(get_permalink($page));
    foreach (wp_get_nav_menu_items($menu) ?: [] as $item) {
        if (($item->object === 'page' && (int) $item->object_id === $page->ID)
            || untrailingslashit($item->url) === $url) {
            return;
        }
    }
    wp_update_nav_menu_item($menu, 0, [
        'menu-item-object-id' => $page->ID,
        'menu-item-object' => 'page',
        'menu-item-type' => 'post_type',
        'menu-item-title' => $label,
        'menu-item-status' => 'publish',
    ]);
}

add_action('transition_post_status', static function (string $new, string $old, WP_Post $page): void {
    if ($new !== 'publish' || $old === 'publish' || $page->post_type !== 'page' || dan_catalogue_context($page)) {
        return;
    }
    $menu = (int) (get_nav_menu_locations()['primary'] ?? 0);
    if ($menu) {
        dan_add_primary_page($menu, $page);
    }
}, 10, 3);

function dan_primary_navigation(): void
{
    $portfolio = dan_premium_portfolio_page();
    $items = [
        'Home' => [home_url('/'), is_front_page()],
        'About' => [dan_page_url('studio'), is_page('studio')],
        'Portfolio' => [$portfolio ? get_permalink($portfolio) : home_url('/#selected-work'), dan_is_premium_portfolio()],
        'Contact' => [dan_page_url('contact') ?: home_url('/#contact'), is_page('contact')],
    ];
    echo '<ul class="dan-menu">';
    foreach ($items as $label => [$url, $active]) {
        if ($label === 'Portfolio') {
            dan_service_dropdown();
        }
        if ($url) {
            printf('<li%s><a href="%s"%s>%s</a></li>', $active ? ' class="current-menu-item"' : '', esc_url($url),
                $active ? ' aria-current="page"' : '', esc_html($label));
        }
    }
    echo '</ul>';
}

function dan_service_dropdown(): void
{
    $services = dan_premium_services();
    $page = dan_current_catalogue_page();
    $context = $page ? dan_catalogue_context($page) : [];
    $selected = $context[0] ?? array_key_first($services);
    $icons = [
        'M3 8 12 3l9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5',
        'M3 4h18v13H3zM8 21h8m-4-4v4',
        'M4 13C4 6 8 3 12 3s8 3 8 10m-12 0c0-4 2-6 4-6s4 2 4 6c0 5-1 7-3 9m-2-10c0 4-1 6-3 9M5 18l1-3',
        'M12 2 3 7v10l9 5 9-5V7l-9-5ZM3 7l9 5 9-5m-9 5v10',
        'm3 15 6-6 4 4 7-8m-5 0h5v5M4 21v-3m5 3v-5m5 5v-4m5 4v-8',
    ];
    $active = is_page('services') || $page;
    ?>
    <li class="dan-mega<?php echo $active ? ' is-current' : ''; ?>">
        <button class="dan-mega-trigger" type="button" aria-expanded="false" aria-controls="dan-service-menu">Services <span aria-hidden="true"></span></button>
        <noscript><a href="<?php echo esc_url(dan_page_url('services')); ?>">All Services</a></noscript>
        <div class="dan-mega-panel" id="dan-service-menu" hidden inert>
            <div class="dan-mega-layout">
                <div class="dan-mega-list">
                    <p class="dan-mega-eyebrow">Explore our expertise</p>
                    <ul>
                    <?php $index = 0; foreach ($services as $slug => $data) {
                        $record = dan_catalogue_page($slug);
                        $label = $record ? get_the_title($record) : dan_creative_worlds()[$slug][0];
                        $current = $page && $page->post_name === $slug;
                        ?>
                        <li>
                            <a href="<?php echo esc_url(dan_service_url($slug)); ?>" data-mega-row="<?php echo esc_attr($slug); ?>"
                                <?php echo $selected === $slug ? ' class="is-previewed"' : ''; ?><?php echo $current ? ' aria-current="page"' : ''; ?>>
                                <span class="dan-mega-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="<?php echo esc_attr($icons[$index++]); ?>"/></svg></span>
                                <span><strong><?php echo esc_html($label); ?></strong><small><?php echo esc_html($data['short']); ?></small></span>
                                <span class="dan-mega-arrow" aria-hidden="true">→</span>
                            </a>
                        </li>
                    <?php } ?>
                    </ul>
                </div>
                <div class="dan-mega-visual">
                    <?php $index = 0; foreach ($services as $slug => $data) { ++$index; ?>
                        <article data-mega-preview="<?php echo esc_attr($slug); ?>"<?php echo $selected !== $slug ? ' hidden' : ''; ?>>
                            <div class="dan-mega-image"><?php dan_premium_media($data['art'], $data['alt']); ?></div>
                            <p class="dan-mega-count"><?php echo esc_html(sprintf('%02d', $index)); ?> / Our expertise</p>
                            <p class="dan-mega-headline"><?php echo esc_html($data['headline']); ?></p>
                            <p class="dan-mega-description"><?php echo esc_html($data['intro']); ?></p>
                            <a href="<?php echo esc_url(dan_service_url($slug)); ?>">Explore Service <span aria-hidden="true">↗</span></a>
                        </article>
                    <?php } ?>
                </div>
            </div>
            <div class="dan-mega-bottom">
                <a href="<?php echo esc_url(dan_page_url('services')); ?>"<?php echo is_page('services') ? ' aria-current="page"' : ''; ?>>View All Services <span aria-hidden="true">↗</span></a>
            </div>
        </div>
    </li>
    <?php
}

