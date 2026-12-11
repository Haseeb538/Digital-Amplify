# Digital Amplify motion corrections

The changes are installed in the active digital-amplify-next WordPress theme. The baseline ZIP was made before editing. No additional pages or WordPress database changes were part of the work.

## Display alignment

The featured screen has a 6.3 × 2.8 world-unit face. The camera and display rotation converge on a front-facing portfolio rectangle. The live portfolio link uses a CSS homography of the four camera-projected corners, then releases into document flow with the native scroll displacement carried through the final interval. The same HTML panel, artwork and typography continue past the release. The preceding canvas and HTML headline use Space Grotesk, the same project record, centered image crop, matching backdrop and measured overlap. Narrow viewports and reduced motion use the normal HTML portfolio layout.

Four desktop dimensions were measured while resizing and reversing, with a maximum 0.175 CSS px bounding-box difference between the projected quadrilateral and the transformed element. This measures placement. It does not measure visual perception or antialiasing. Screenshots document the release on both sides.

## GPU raster trace

The baseline lower-only sweep showed a 150.3 ms animation interval during a 177.7 ms GPU raster flush. The final trace still had a 116.9 ms interval at scroll Y 10468, in Contact, during a 139.0 ms GPU raster flush. Chrome attributed the affected paint to the document layer, not to an individual image, JavaScript function or texture. No overlapping main-thread script, layout, or image-decode event of comparable duration was visible. It would be inaccurate to assign the driver wait to one asset.

The homepage no longer enqueues GSAP ScrollTrigger, whose raf bug-fix callback appeared in the baseline trace. The route uses small individual SVG paint surfaces, cached marker positions and updates only segments whose visible state changes. Image movement uses transforms with cached geometry. Layout measurement happens on resize or font readiness, not every scroll step. The WebGL drawing buffer shrinks well below the handoff and is restored on the way back.

The sweep order was lower first and full homepage second on both runs. These are comparable measurements for each sweep, but the full sweeps had already traversed the lower page in the same browser. The cold lower-only spike remains unresolved.

## Files changed

- front-page.php
- functions.php
- portfolio-panel.php
- assets/handoff.css
- assets/js/handoff.js
- assets/js/homepage-motion.js
- assets/js/unbound.js

The main gate remains procedural geometry. The plates have curved cross-sections, deeper internal ribs and modeled actuators visible from oblique angles and during traversal. The project imagery is still a texture or a live HTML image, depending on where the visitor is in the journey.
