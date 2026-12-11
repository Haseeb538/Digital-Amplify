# Digital Amplify project context

- Active custom theme: C:/xampp/htdocs/mywebsite/wordpress/wp-content/themes/digital-amplify-next. Local site: http://localhost/mywebsite/wordpress/.
- Stack: WordPress/PHP on XAMPP, Space Grotesk, native scrolling, Three.js/WebGL and page-specific GSAP/ScrollTrigger on existing internal pages.
- Homepage: front-page.php assembles the UNBOUND intro, portfolio-panel.php, editorial-home.php and global header/footer. functions.php handles asset loading.
- Motion: assets/js/unbound.js owns the scene and camera; assets/js/handoff.js projects the live portfolio panel; assets/js/homepage-motion.js coordinates the homepage frame queue and editorial SVG route. Styles include assets/handoff.css, assets/quality.css and assets/editorial.css.
- Existing content: editable portfolio and service records, Studio/About, Services, Creative Experiences, and the WordPress inquiry form. Keep existing records and URLs.
- Latest verified work: three connected 3D environments, desktop portfolio handoff and responsive fallback, redesigned lower homepage and shared mobile navigation. The handoff was checked in headed Chrome at seven viewport sizes.
- Below-hero layout: portfolio-panel.php and editorial-home.php implement the reference design while preserving the feature slot and hero files. Homepage-only assets are assets/below-hero.css and assets/js/below-hero.js.
- Pending: cold lower-page GPU raster stall near Contact still needs diagnosis. Prior trace peaked at 116.9 ms; hiding the route reproduced the stall, while one browser-only run with Contact hidden peaked at 17.3 ms. This isolates a candidate area, not a proven component cause. Evidence is in final-motion-review under the sibling digital-amplify-new workspace. Inquiry email is unconfigured. No additional page development is currently authorized.
