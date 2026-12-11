<?php
defined('ABSPATH') || exit;
$slug = $args['slug'];
?>
<?php if ($slug === 'web-design-development') { ?>
    <div class="ps-demo ps-devices" data-device-demo>
        <div class="ps-controls" aria-label="Demo viewport"><?php foreach (['desktop'=>'Desktop','laptop'=>'Laptop','tablet'=>'Tablet','phone'=>'Phone'] as $key=>$label) { ?>
            <button type="button" data-device="<?php echo esc_attr($key); ?>" aria-pressed="<?php echo $key === 'desktop' ? 'true' : 'false'; ?>"><?php echo esc_html($label); ?></button>
        <?php } ?></div>
        <div class="ps-device" data-viewport="desktop">
            <div class="ps-demo-chrome"><span aria-hidden="true">● ● ●</span><span>FORMA · Responsive concept</span></div>
            <div class="ps-demo-site"><div><p class="ds-kicker">FORMA / Architecture</p><h3>Spaces for a changing world.</h3><p>Explore architecture through a responsive, editorial layout.</p></div>
                <?php dan_premium_media('services-web', 'FORMA responsive web design concept'); ?>
            </div>
        </div>
    </div>
<?php } elseif ($slug === 'creative-digital-experiences') { ?>
    <div class="ps-demo ps-interactive" data-creative-demo>
        <div class="ps-controls" aria-label="Experience views">
            <button type="button" data-scene="0" aria-pressed="true">Discover</button>
            <button type="button" data-scene="1" aria-pressed="false">Interact</button>
            <button type="button" data-scene="2" aria-pressed="false">In space</button>
        </div>
        <?php foreach ([
            ['experience-websites','A cinematic web interface','Discover the story at your own pace.'],
            ['experience-interactive','An interactive product presentation','Choose a detail and see the presentation respond.'],
            ['experience-installations','A projected spatial experience','Imagine the same story in a physical setting.'],
        ] as $i=>[$art,$alt,$label]) { ?>
            <figure data-scene-panel="<?php echo esc_attr((string) $i); ?>"<?php echo $i ? ' hidden' : ''; ?>>
                <?php dan_premium_media($art, $alt); ?><figcaption><?php echo esc_html($label); ?></figcaption>
            </figure>
        <?php } ?>
    </div>
    <p><a class="ds-link" href="<?php echo esc_url(add_query_arg('experience_lab', '1', get_permalink()) . '#experience-lab'); ?>">Open the interactive Experience Lab ↗</a></p>
<?php } elseif ($slug === '3d-motion') { ?>
    <div class="ps-demo ps-motion" data-motion-demo>
        <div class="ps-motion-stage">
            <?php dan_premium_media('services-motion', 'Rendered motion study, used as the fallback for the interactive sculpture'); ?>
            <canvas aria-label="Interactive 3D sculpture" hidden></canvas>
        </div>
        <div class="ps-controls ps-motion-controls" aria-label="Sculpture controls">
            <button type="button" data-load-object>Load real-time 3D</button>
            <label>Rotate <input type="range" min="0" max="360" value="15" data-rotate disabled></label>
            <label>Surface <select data-material disabled><option value="chrome">Chrome</option><option value="copper">Copper</option><option value="navy">Navy ceramic</option></select></label>
        </div>
        <p data-motion-status aria-live="polite">Static render shown. Load the interactive geometry to experiment with rotation and materials.</p>
    </div>
<?php } elseif ($slug === 'branding-identity') { ?>
    <div class="ps-brand-spread">
        <figure><?php dan_premium_media('services-brand', 'Physical and digital brand applications for the FORMA concept'); ?><figcaption>FORMA · Identity applications</figcaption></figure>
        <figure><?php dan_premium_media('editorial-serein', 'Serein fragrance packaging concept'); ?><figcaption>Serein · Packaging concept</figcaption></figure>
    </div>
<?php } else { ?>
    <div class="ps-growth-demo">
        <figure><?php dan_premium_media('services-growth', 'Concept campaign presentation with illustrative graphics'); ?><figcaption>Campaign concept · Illustrative analytics</figcaption></figure>
        <ol>
            <li><strong>Discover</strong><span>Search and social placements.</span></li>
            <li><strong>Explore</strong><span>Relevant landing pages and creative.</span></li>
            <li><strong>Evaluate</strong><span>Agreed conversion events and review cadence.</span></li>
        </ol>
    </div>
<?php } ?>

