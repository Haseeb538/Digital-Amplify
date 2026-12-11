<?php $projects = dan_editorial_projects(); ?>
<div class="work-exhibition" aria-label="More selected work">
    <?php foreach ($projects as $index => $item) {
        $destination = $item['link'] ?: '#' . $item['id'];
        $label = $item['concept'] ? 'Concept study' : $item['type'];
        if ($item['concept'] && $item['type']) {
            $label .= ' / ' . $item['type'];
        }
        ?>
        <article class="work-spread">
            <a class="spread-image ed-reveal" data-rail-media href="<?php echo esc_url($destination); ?>"
                aria-label="<?php echo esc_attr('View ' . $item['title']); ?>" data-project-image>
                <?php dan_editorial_image($item['image']); ?>
                <?php if ($item['video']) { ?>
                    <video src="<?php echo esc_url($item['video']); ?>" muted playsinline loop preload="none" aria-hidden="true"></video>
                <?php } ?>
                <span class="project-follower" aria-hidden="true">View project ↗</span>
            </a>
            <div class="spread-caption">
                <span class="spread-number" data-rail-node aria-hidden="true"><b><?php echo esc_html(sprintf('%02d', $index + 2)); ?></b></span>
                <div>
                    <p class="ed-kicker"><?php echo esc_html($label); ?></p>
                    <h3><a href="<?php echo esc_url($destination); ?>"><?php echo esc_html($item['title']); ?></a></h3>
                </div>
                <a class="ed-arrow" href="<?php echo esc_url($destination); ?>" aria-label="<?php echo esc_attr('View ' . $item['title']); ?>">↗</a>
            </div>
            <?php if (!$item['link']) { ?>
                <div class="concept-detail" id="<?php echo esc_attr($item['id']); ?>" tabindex="-1" aria-label="<?php echo esc_attr($item['title'] . ' project details'); ?>">
                    <p><?php echo esc_html($item['summary']); ?></p>
                    <a href="#selected-work">Back to Selected Work <span aria-hidden="true">↑</span></a>
                </div>
            <?php } ?>
        </article>
    <?php } ?>
</div>
