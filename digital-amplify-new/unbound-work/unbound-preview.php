<?php
require_once dirname(__DIR__, 4) . '/wp-load.php';
header('X-Robots-Tag: noindex, nofollow');
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php echo esc_attr(get_bloginfo('charset')); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>UNBOUND — Digital Amplify</title>
<link rel="stylesheet" href="assets/unbound.css">
</head>
<body>
<header class="mast"><a href="<?php echo esc_url(home_url('/')); ?>">Digital Amplify<span>.</span></a><small>UNBOUND / SPATIAL STUDY</small><a href="#review">Skip experience</a></header>
<main>
<div class="journey">
<section class="stage" aria-label="UNBOUND cinematic prototype">
<div class="visual" aria-hidden="true"></div>
<div class="copy">
<p class="chapter">01 / THE AWAKENING</p>
<h1>BEYOND THE<br><em>ORDINARY.</em></h1>
<p class="summary">Design, technology and imagination, set in motion.</p>
</div>
<div class="bar">
<span class="prompt">↓ &nbsp; Scroll to travel</span>
<progress max="1" value="0" aria-label="Journey progress"></progress>
<label>Quality <select><option>High</option><option selected>Balanced</option><option>Performance</option></select></label>
<button type="button" aria-pressed="false">Sound off</button>
</div>
</section>
</div>
<section id="review" tabindex="-1">
<p class="chapter">UNBOUND / THREE CONNECTED SPACES</p>
<h2>The Creative Laboratory<span>.</span></h2>
<p>Experimental environments, responsive interfaces and physical displays. Vanta Form is an architectural concept study.</p>
<a href="<?php echo esc_url(home_url('/#selected-work')); ?>">Explore Digital Amplify work ↗</a>
</section>
</main>
<script type="module" src="assets/js/unbound.js"></script>
</body>
</html>