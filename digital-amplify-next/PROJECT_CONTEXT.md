# Digital Amplify project context

- Active custom theme: C:/xampp/htdocs/mywebsite/wordpress/wp-content/themes/digital-amplify-next. Local site: http://localhost/mywebsite/wordpress/.
- Stack: WordPress/PHP on XAMPP, Poppins, native scrolling, Three.js/WebGL and page-specific GSAP/ScrollTrigger on existing internal pages.
- Homepage: front-page.php assembles the UNBOUND intro, portfolio-panel.php, editorial-home.php and global header/footer. functions.php handles asset loading.
- Motion: assets/js/unbound.js owns the scene and camera; assets/js/handoff.js projects the live portfolio panel; assets/js/homepage-motion.js coordinates the homepage frame queue and editorial SVG route. Styles include assets/handoff.css, assets/quality.css and assets/editorial.css.
- Existing content: editable portfolio and service records, Studio/About, Services, Creative Experiences, and the WordPress inquiry form. Keep existing records and legacy URLs; use WordPress permalinks for new links.
- Latest verified work: three connected 3D environments, desktop portfolio handoff and responsive fallback, redesigned lower homepage and shared mobile navigation. The handoff was checked in headed Chrome at seven viewport sizes.
- Below-hero layout: portfolio-panel.php and editorial-home.php implement the reference design while preserving the feature slot and hero files. Homepage-only assets are assets/below-hero.css and assets/js/below-hero.js.
- Pending: cold lower-page GPU raster stall near Contact still needs diagnosis. Prior trace peaked at 116.9 ms; hiding the route reproduced the stall, while one browser-only run with Contact hidden peaked at 17.3 ms. This isolates a candidate area, not a proven component cause. Evidence is in final-motion-review under C:/Users/WebTeam Haseeb/Documents/Digital Amplify/digital-amplify-new. Inquiry email is unconfigured. 

- The current service offering consists of five dedicated category pages (IDs 12–16). Thirty earlier capability records retain their direct URLs and published content. The entry point is service-catalogue.php with service-install.php, service-routes.php, page-service-detail.php, and assets/service-catalogue.json. Appearance navigation uses one Home item and the Services hierarchy. The original Creative Experiences Lab remains available from category 14.
- Service content is editable in Pages via Service page content and Featured image. Tools → Service catalogue provisions records, preserving editor content. The local site advertises /index.php/services/... paths for catalogue pages, and legacy ?page_id= links resolve. The protected homepage source matches the pre-change backup. Inquiry category preselection works; email is still unconfigured.

- Premium services and Portfolio: page-premium-service.php and premium-service-demo.php serve the five categories; page-portfolio.php reuses Work ID 8. The five-service mega menu belongs to navigation.php and assets/service-navigation.css with assets/js/service-navigation.js. Existing homepage templates, sections, cinematic files and audio paths are preserved. Visual QA files are in Documents/Digital Amplify/Premium Services Review.

- Global typography and spacing use assets/site-rhythm.css and local Poppins weights 400, 500, 600 and 700. Verified 42 live routes at desktop, tablet and mobile widths in Chrome.

- Creative Digital Experiences (ID 14) now uses creative-experiences-editorial.php with assets/creative-experiences.css. The existing lab query route is retained. The category itself is 2D.
