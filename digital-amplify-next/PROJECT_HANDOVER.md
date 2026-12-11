# Digital Amplify project handover

Last verified 2026-12-11. The WordPress site runs the `digital-amplify-next` custom theme. The homepage combines the UNBOUND cinematic intro with a live portfolio handoff and editorial content. Studio and the Services hub have dedicated templates. Five premium category pages are the current service catalogue. Thirty earlier capability routes are preserved as legacy pages. The open operational items are inquiry email and an intermittent cold-scroll raster stall near Contact.

Use [WEBSITE_KNOWLEDGE_GRAPH.md](WEBSITE_KNOWLEDGE_GRAPH.md) to trace pages, components, data and fallbacks.

## Local environment and ownership

| Item | Location or current state |
| --- | --- |
| Website | `http://localhost/mywebsite/wordpress/` |
| WordPress admin | `http://localhost/mywebsite/wordpress/wp-admin/` |
| Active theme | `C:/xampp/htdocs/mywebsite/wordpress/wp-content/themes/digital-amplify-next` |
| Review and staging workspace | `C:/Users/WebTeam Haseeb/Documents/Digital Amplify/digital-amplify-new`; contains early theme files, phase archives, videos, screenshots and review scripts |
| Runtime | WordPress 7.2 observed locally, PHP on XAMPP, native scrolling, bundled Three.js, and GSAP/ScrollTrigger 3.13.0 for the dedicated internal templates |
| Assets | Theme CSS and ES modules, WebP media and locally hosted Poppins in `assets/`; WordPress uploads can override selected artwork |
| Content and settings | WordPress database and uploads. Theme PHP supplies defaults, templates, post-type registration and Customizer controls |
| Build and release | WordPress serves the PHP, CSS and JavaScript directly. Prior release ZIPs use `digital-amplify-next` as the top-level directory |

Start Apache and MySQL in XAMPP and open the local site. Confirm **Appearance → Themes** shows Digital Amplify Next and **Appearance → Menus** has a menu assigned to Primary. Local CLI PHP is `C:/xampp/php/php.exe`. Read `PROJECT_CONTEXT.md` and `AGENTS.md` at the start of a work session. Use `README.txt` as phase history, especially when interpreting old chapter names and progress ranges.

## Route and implementation inventory

The main site retains plain permalinks. Dedicated service pages use scoped /index.php/services/... slug paths, and legacy page-ID links remain valid. IDs below describe this installation.

| Route | Local URL suffix | Implementation |
| --- | --- | --- |
| Homepage | `/` | `front-page.php` with UNBOUND, featured work, selected-work exhibition, studio, expertise, process, optional client stories and inquiry |
| Studio | `?page_id=9` | `page-studio.php` loads the selectable About Digital Amplify template and preserves WordPress page content in Our Story |
| Services | `?page_id=10` | `page-services.php`; five categories, sub-service links, illustrative media and preserved editor content |
| Creative Digital Experiences | `index.php/services/creative-digital-experiences/` (ID 14) | Shared catalogue overview links to the original interactive Experience Lab via `?experience_lab=1#experience-lab` |
| Other service categories | IDs 12, 13, 15 and 16 | Web Design & Development, Branding & Identity, 3D & Motion Experiences, Growth Marketing. Each category links to its dedicated child pages |
| Other published pages | `?page_id=2`, `8`, `11` | Sample Page, Work and Contact use general WordPress rendering. The theme footer directs Work and Contact to the homepage sections |

The Primary navigation is Home, About, Services, Portfolio and Contact with the existing Start a Project CTA. Services opens a two-column five-service preview on desktop and a five-link group on mobile. `dan_service_url()` links to the published catalogue page. A configured sub-service destination takes precedence if supplied; otherwise the resolver selects the matching published page. The Work page and footer/portfolio links remain available.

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
| Dedicated services | **Pages → select the page → Service page content** for hero, overview, capabilities, benefits, process, technologies, six FAQs, related project IDs, related slugs, inquiry headline and meta description. Edit the page title in the standard editor and use Featured image for artwork. **Customize → Creative Digital Experiences** edits the original Lab presentation. |

On this installation the portfolio exhibition uses bundled examples. Client Stories and Team Profiles are hidden until eligible published records exist. The bundled Vanta Form, FORMA and editorial project examples use conceptual artwork. Keep concept labels when editing or reusing them. Theme-provided artwork lives in `assets/media`; the Poppins SIL Open Font License is beside the WOFF2 files, and bundled runtime files are in `assets/vendor`.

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
- Existing service editor copy was preserved. Where the historical placeholder exists, the dedicated template shows the new catalogue content in its place. Related portfolio sections appear only when matching published projects or explicitly selected published IDs exist.

## Testing, release and rollback

- After PHP edits, lint touched files with XAMPP PHP and check the affected routes in WordPress. After template or media edits, verify both defaults and configured overrides.
- For homepage motion changes, test cold load, fast and slow forward and reverse scrolling, resizing across the desktop cutoff, quality selection, skip link, and the feature link before and after release. Test touch, reduced motion, and the poster/normal-flow fallback with WebGL unavailable.
- For editing and navigation changes, test published and empty editorial states, service detail and hub fallback links, keyboard access, focus behavior, the mobile menu and footer destinations.
- Before creating a deployment backup of the theme, WordPress database or uploads, ask for the user's explicit permission. Package the active theme directory with its bundled assets. Preserve the site’s URLs, settings and content during migration. Recheck on staging before promoting.
- For a theme regression, restore the last known-good theme files. Restore database or uploads from the matching backup if the deployment also changed that state.

## Evidence locations

These folders are in the local review workspace at C:/Users/WebTeam Haseeb/Documents/Digital Amplify/digital-amplify-new.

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

The GitHub destination is https://github.com/Haseeb538/Digital-Amplify. The GitHub source snapshot places digital-amplify-next and digital-amplify-new side by side. The local review workspace is in Documents. WordPress content and uploads remain in the local installation.

## Review evidence cleanup

The local review workspace was cleaned on 2026-12-11. The ten raw motion traces, extracted video frames and byte-identical review copies were removed. The recordings, timing summaries, alignment JSON, review notes and distinct phase archives remain locally. For raw traces and extracted frames, use the existing GitHub snapshot at commit 3e138d682af7fbbb4fed4190b1507d4eee2b75b0.

## Local theme and plugin cleanup

Digital Amplify Beyond was the inactive digital-amplify-new theme. Its files were relocated to the review workspace in Documents, outside the WordPress theme directory and web server. Its standalone UNBOUND preview and the historical scripts that point to the old theme URL require an isolated staging setup to run. The local WordPress site uses Digital Amplify Next, with Twenty Twenty-Five available as a fallback and no active plugins. The inactive Elementor and Maison Elara Elementor plugin files were removed after checking for stored Elementor content and plugin references.

## Service catalogue installation and editing

Activate Digital Amplify Next and use Tools → Service catalogue to provision the five category records. Earlier capability records remain available where already installed. Existing page IDs and editor content are retained. The installer can be run again. WordPress installs the new pages into its own database, outside the ZIP.

The registered catalogue uses the site’s built-in permalink structure when one is configured. The local XAMPP plain-permalink installation uses the optional dan_service_path_urls setting for Apache PATH_INFO, which emits slug URLs under /index.php/services/. Leave it disabled on servers without PATH_INFO and use the WordPress-generated page links. WordPress handles canonical links and publishes catalogue pages in the sitemap.

The Start a Project link preselects the category on the existing inquiry form when the default homepage inquiry destination is used. The contact handler and validation are unchanged. Inquiry mail still needs configuration and a delivery test. Concept imagery and illustrations are labeled as such.

Chrome checks cover all 35 catalogue URLs at desktop, tablet and mobile sizes, including their headings, canonical links, descriptions, loaded hero art and horizontal overflow. Separate checks cover keyboard and touch-sized navigation, FAQs, homepage/Work/Services routes, the preserved Experience Lab, legacy URLs, sitemap inclusion and inquiry category preselection. No homepage Three.js or GSAP scripts are loaded on the dedicated service pages.

## Premium catalogue and Portfolio

The public catalogue consists of the five category pages. The Services hub links to in-page capability sections. Earlier capability pages stay published at their URLs and are omitted from the primary navigation and core sitemap. The existing Work page (ID 8) now renders the Portfolio while keeping its editor body and URL.

In Pages, use Service page content and Featured image for each category. Portfolio uses existing Portfolio Projects with the featured Vanta Form concept; manage its heading, introduction and CTA in Customize → Portfolio page. Use the existing Portfolio Projects fields for project details, imagery and optional video previews. No published client projects were added.

The device and Creative Experience demonstrations use DOM controls. The 3D & Motion sculpture dynamically imports Three.js after activation and renders on input and resize. Mega menu art is preloaded at idle on desktop and the mobile group omits preview images. The original Creative Experiences Lab remains linked from its overview.

Artwork: premium-responsive-devices.webp and premium-still-form.webp, with 480px variants in assets/media, are original generated device and brand application concepts. Visual evidence and live route links are in Documents/Digital Amplify/Premium Services Review/premium-services-review.html.

## Global typography and spacing

assets/site-rhythm.css sets local Poppins, shared layout widths and spacing for the header, editorial content and service layouts. The live canvas captions also use Poppins. Words already embedded in raster artwork remain part of those artwork files. Chrome verified Poppins on headings and body text, with no document-level horizontal overflow, on all 42 checked routes at desktop, tablet and mobile widths.

- The Creative Digital Experiences 2D phase is live at index.php/services/creative-digital-experiences/. Headed Chrome verified 1440, 768 and 390 px layouts, artwork, FAQ disclosure, capability anchor and related and inquiry links. New assets, real-time demonstrations and advanced motion are deferred.
