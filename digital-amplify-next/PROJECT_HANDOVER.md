# Digital Amplify project handover

Last verified 2026-12-11. The WordPress site runs the `digital-amplify-next` custom theme. The homepage combines the UNBOUND cinematic intro with a live portfolio handoff and editorial content. Studio, Services and Creative Digital Experiences have dedicated templates. The open operational items are inquiry email and an intermittent cold-scroll raster stall near Contact.

Use [WEBSITE_KNOWLEDGE_GRAPH.md](WEBSITE_KNOWLEDGE_GRAPH.md) to trace pages, components, data and fallbacks.

## Local environment and ownership

| Item | Location or current state |
| --- | --- |
| Website | `http://localhost/mywebsite/wordpress/` |
| WordPress admin | `http://localhost/mywebsite/wordpress/wp-admin/` |
| Active theme | `C:/xampp/htdocs/mywebsite/wordpress/wp-content/themes/digital-amplify-next` |
| Review and staging workspace | Sibling `digital-amplify-new`; includes early theme files, phase archives, videos, screenshots and review scripts |
| Runtime | WordPress 7.2 observed locally, PHP on XAMPP, native scrolling, bundled Three.js, and GSAP/ScrollTrigger 3.13.0 for the dedicated internal templates |
| Assets | Theme CSS and ES modules, WebP media and local Space Grotesk in `assets/`; WordPress uploads can override selected artwork |
| Content and settings | WordPress database and uploads. Theme PHP supplies defaults, templates, post-type registration and Customizer controls |
| Build and release | WordPress serves the PHP, CSS and JavaScript directly. Prior release ZIPs use `digital-amplify-next` as the top-level directory |

Start Apache and MySQL in XAMPP and open the local site. Confirm **Appearance → Themes** shows Digital Amplify Next and **Appearance → Menus** has a menu assigned to Primary. Local CLI PHP is `C:/xampp/php/php.exe`. Read `PROJECT_CONTEXT.md` and `AGENTS.md` at the start of a work session. Use `README.txt` as phase history, especially when interpreting old chapter names and progress ranges.

## Route and implementation inventory

The local base URL uses plain permalinks. IDs below describe this installation.

| Route | Local URL suffix | Implementation |
| --- | --- | --- |
| Homepage | `/` | `front-page.php` with UNBOUND, featured work, selected-work exhibition, studio, expertise, process, optional client stories and inquiry |
| Studio | `?page_id=9` | `page-studio.php` loads the selectable About Digital Amplify template and preserves WordPress page content in Our Story |
| Services | `?page_id=10` | `page-services.php`; five categories, sub-service links, illustrative media and preserved editor content |
| Creative Digital Experiences | `?page_id=14` | `page-creative-digital-experiences.php` loads Beyond the Screen; includes Lab controls, capabilities, story, concept, technology, FAQ, related services and closing CTA |
| Other service records | `?page_id=12`, `13`, `15`, `16` | Web Design & Development, Branding & Identity, 3D & Motion, Growth Marketing. Published placeholder records. Visitors generally reach the matching section on Services through the service resolver |
| Other published pages | `?page_id=2`, `8`, `11` | Sample Page, Work and Contact use general WordPress rendering. The theme footer directs Work and Contact to the homepage sections |

`navigation.php` adds newly published, public pages to an assigned Primary menu and checks for existing page or URL entries. Review the menu after publishing. Services uses published detail pages only when substantive content is present. A sub-service can use a configured destination, a matching published substantive page under Services or a shorter matching path, or remain listed on the hub.

## Editing content

| What to edit | Where to edit it |
| --- | --- |
| Homepage headline, supporting copy, fallback poster, showreel and project CTA | **Appearance → Customize → The Awakening**. The showreel control appears when an attachment is configured |
| Vanta Form feature | **Customize → Featured work**. Updates the live feature and its case study. Check the cinematic display after changing its project name or image |
| Additional projects | **Portfolio Projects → Add New**. Set title, body, excerpt, featured image, exhibition discipline and concept label. Optional MP4 or WebM preview. Set Order for sequence |
| Studio introduction, expertise copy and process | **Customize → Editorial homepage** |
| Quotes | **Client Stories → Add New**. Title is the name, body is the quote, excerpt is the company and featured image is optional |
| Contact details and social destinations | **Customize → Contact and social links** |
| Studio page | **Pages → Studio** for existing body. **Customize → About Digital Amplify** for hero, story, principles, mission, vision, approach and optional images |
| Team | **Team Profiles → Add New**. Title is name, excerpt is role, body is biography, featured image is portrait. Optional LinkedIn, Instagram and website |
| Services | **Pages → Services** for existing body. **Customize → Services / Everything Connected** for hero, service sections, artwork, previews, capability URLs and CTA |
| Creative Digital Experiences | **Pages → Creative Digital Experiences** for body. **Customize → Creative Digital Experiences** for hero, capabilities, concept, technology, FAQ, related links and CTA |

On this installation the portfolio exhibition uses bundled examples. Client Stories and Team Profiles are hidden until eligible published records exist. The bundled Vanta Form, FORMA and editorial project examples use conceptual artwork. Keep concept labels when editing or reusing them. Theme-provided artwork lives in `assets/media`; the Space Grotesk license is beside the font, and bundled runtime files are in `assets/vendor`.

## Inquiry operations

1. Configure the WordPress mail transport on the target installation and verify it can deliver mail to the intended inbox.
2. In **Customize → Contact and social links**, set the inquiry recipient and enable sending.
3. Submit a clearly marked test inquiry on the target environment. Check the confirmation screen, recipient inbox and Reply-To address. The application reports acceptance by `wp_mail()`; inbox delivery requires a separate check.
4. For failures, verify the enable switch and recipient first, then inspect mail transport. A stale page can produce an expired nonce response. Repeated requests from one IP can reach the handler’s transient rate limit.

`inquiry.php` checks request method, nonce, honeypot and field validity. It uses a six-attempt threshold with a ten-minute transient and redirects with HTTP 303 to a short-lived, single-use status token. Local sending was disabled or unconfigured at verification time. Prior testing covered required fields and expired nonce behavior. Delivery remains unverified.

## Build and revision history

| Phase | Delivered work |
| --- | --- |
| 1 | The Awakening intro, editable hero and media, fallback poster and initial Canvas 2D/WebGL paths |
| 2 | Enter the Unknown with open-shell imagery and a depth-projected tunnel |
| 3 | Imagination Takes Shape with a creative gallery, Vanta Form screens and identity assets |
| 4 | The Creative Universe with five service clusters and service destinations |
| 5 | From Imagination to Impact with a 3D display to HTML portfolio takeover and reverse-scroll behavior |
| 6 | Editorial homepage, additional work, studio, expertise, process, optional testimonials, inquiry and footer |
| 7.1 | Studio/About template, editorial sculpture, principles, mission and vision, team and approach |
| 7.2 | Services hub with five service sections, managed detail destinations, responsive device demo and 3D motion sculpture |
| 7.3 | Creative Digital Experiences page, interactive materials and lighting Lab, shared story canvas, FAQ and related services |
| UNBOUND | Replaced the homepage opener with three connected 3D environments, a procedural gate and lab sequence, native-scroll controls, quality presets, sound toggle and responsive fallback |
| Quality and palette revisions | Consolidated the featured portfolio, revised shared colors, kept headings and process copy readable during fast scrolling, improved service previews and mobile navigation, and revised Contact form layout |
| Handoff and motion revisions | Added projected corner alignment, continuous release into document flow, shared homepage frame scheduling, segmented SVG paint regions, cached layout measurements and smaller drawing buffers below the handoff |
| Below-hero revision | Updated the exhibition, studio, expertise, process and Contact layouts with homepage-only CSS and JS while retaining the hero and feature slot |

The early README covers a previous cinematic pipeline. Use current source and the newer review evidence for live behavior.

## Verification and open work

- Local WordPress inspection confirmed the active theme, ten published pages, an assigned Primary menu and zero published records in each of the three theme post types. The homepage returned HTTP 200.
- Prior headed Chrome review exercised seven viewport sizes, mobile menu Escape behavior, service row interaction and local navigation. The separate handoff alignment review measured a maximum 0.175 CSS px bounding-box difference across four desktop dimensions. That metric measures geometry under the recorded test conditions.
- The cold lower-page sweep recorded a 116.9 ms frame interval near Contact during a 139.0 ms GPU raster flush. Hiding the editorial route reproduced the stall. One browser-only run with Contact hidden peaked at 17.3 ms. The cause is unresolved. Reproduce with a fresh browser context and the same sweep order before attributing a performance change to a component.
- Inquiry transport and delivery need configuration and a successful end-to-end check before a release that relies on the form.
- Four individual service pages have placeholder content. The hub already supports them. Any further dedicated design or content is future scope.

## Testing, release and rollback

- After PHP edits, lint touched files with XAMPP PHP and check the affected routes in WordPress. After template or media edits, verify both defaults and configured overrides.
- For homepage motion changes, test cold load, fast and slow forward and reverse scrolling, resizing across the desktop cutoff, quality selection, skip link, and the feature link before and after release. Test touch, reduced motion, and the poster/normal-flow fallback with WebGL unavailable.
- For editing and navigation changes, test published and empty editorial states, service detail and hub fallback links, keyboard access, focus behavior, the mobile menu and footer destinations.
- Back up the active theme, WordPress database and uploads before deployment. Package the active theme directory with its bundled assets. Preserve the site’s URLs, settings and content during migration. Recheck on staging before promoting.
- For a theme regression, restore the last known-good theme files. Restore database or uploads from the matching backup if the deployment also changed that state.

## Evidence locations

These folders are in the sibling `digital-amplify-new` workspace.

| Location | Contents |
| --- | --- |
| `digital-amplify-next-phase-*.zip`, `digital-amplify-phase-*` | Historic packages, patches and motion captures |
| `unbound-integration/`, `unbound-review/`, `unbound-work/` | UNBOUND staging, integration and review artifacts |
| `quality-review/changes.md`, `palette-review/` | Quality overhaul, palette evidence and earlier viewport checks |
| `final-motion-review/notes.md`, `final-motion-review/verified-alignment.json` | Handoff alignment, raster traces and comparison notes |
| `below-hero-review/` | Layout comparisons, staging, captures and verification scripts |

## Maintaining this handover

After each change that affects the project’s behavior, structure, content model, deployment, or known issues, update this handover and the knowledge graph in the same work session. Record the affected files or relationships, what shipped, what was verified and what remains open. Keep the phase history concise and update `PROJECT_CONTEXT.md` only when its quick-start summary changes.

## Source repository

The GitHub destination is https://github.com/Haseeb538/Digital-Amplify. The source snapshot places digital-amplify-next and digital-amplify-new side by side so the active theme and review evidence retain their relative paths. WordPress content and uploads remain in the local installation.
