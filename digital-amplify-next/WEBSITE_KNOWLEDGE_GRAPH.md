# Digital Amplify website knowledge graph

Last verified 2026-12-11 in the local XAMPP installation. Pair this graph with [PROJECT_HANDOVER.md](PROJECT_HANDOVER.md) for operating procedures, build history, and evidence.

## Website and visitor routes

```mermaid
flowchart TD
    WP["WordPress database and uploads"] -->|provides pages, menus and settings| Theme["digital-amplify-next"]
    Theme -->|renders| Home["Homepage"]
    Theme -->|renders| Studio["Studio · ID 9"]
    Theme -->|renders| Services["Services · ID 10"]
    Theme -->|renders| Experience["Creative Digital Experiences · ID 14"]
    Theme -->|uses index.php for| Other["Sample Page, Work and Contact"]
    Theme -->|shares| Shell["Header, navigation, footer and design styles"]
    Home -->|opens with| Awakening["UNBOUND · The Awakening"]
    Awakening --> Unknown["Through the Unknown · gate and corridor"]
    Unknown --> Lab["Creative Laboratory · portfolio displays"]
    Lab -->|projects live HTML onto display| Featured["Vanta Form featured project"]
    Featured -->|releases into native scroll| Work["Selected Work and project details"]
    Work --> Intro["Studio introduction"]
    Intro --> Expertise["Five disciplines"]
    Expertise --> Process["Five process stages"]
    Process --> Contact["Contact and project inquiry"]
    Process -->|when published| Stories["Client stories"]
    Stories --> Contact
    Intro -->|links to| Studio
    Expertise -->|uses service resolver| Services
    Expertise -->|uses service resolver| Experience
    Services -->|links to| Categories["Five category pages"]
    Categories -->|present capabilities as| Subservices["In-page capability sections"]
    Categories -->|include| Experience
    Subservices -->|link to| Contact
    Studio -->|when published| Team["Team profiles"]
    Experience -->|contains| Demo["Interactive Lab, story, capabilities, concept, FAQ and related links"]
    Shell -->|default project CTA| Contact
```

## Code and data relationships

Paths are relative to the active theme. A fallback describes the current visitor behavior or source selection.

| Node | Relationship | Target or fallback |
| --- | --- | --- |
| Theme bootstrap | Registers theme support, the Primary menu and conditional asset loading | `functions.php` |
| Shared shell | Renders brand, menu, project links, footer links and contact channels | `header.php`, `footer.php`, `navigation.php`, `assets/js/ui.js` |
| Shared styles | Provide baseline, editorial, quality, palette, typography and layout spacing | `style.css`, `assets/editorial.css`, `assets/quality.css`, `assets/brand-colors.css`, `assets/site-rhythm.css` |
| Homepage | Composes the cinematic stage and editorial continuum | `front-page.php` → `portfolio-panel.php`, `editorial-home.php` |
| UNBOUND | Builds and animates the chamber, gate, corridor and laboratory | `assets/js/unbound.js` → bundled Three.js and homepage CSS |
| Cinematic handoff | Maps the four projected screen corners to the live link with a CSS homography, then releases it into native flow | `unbound.js` → `handoff.js` → `portfolio-panel.php` and `assets/handoff.css`; normal-flow panel on narrow screens or reduced motion |
| Featured work | Supplies the project name and artwork to both the 3D display and HTML panel | `portfolio-content.php` → Featured work Customizer settings → Vanta Form defaults |
| Exhibition | Renders additional work after the feature | `portfolio-panel.php` → `editorial-work.php` → `dan_work` published records or Serein, Meridian and Offgrid examples |
| Editorial continuum | Composes Studio, Expertise, Process, optional Client Stories and Contact | `editorial-home.php` → `editorial-content.php` and `editorial-contact.php` |
| Lower homepage motion | Coordinates native scroll, the SVG route and responsive layout | `assets/js/homepage-motion.js`, `assets/js/below-hero.js`, `assets/below-hero.css`; motion-aware behavior |
| Studio | Preserves page body and adds hero, story, philosophy, mission, vision, optional team, approach and CTA | `page-studio.php` → `page-about.php` → `about-content.php`, `dan_team`, `about.js` → `about-scene.js` |
| Services | Renders the hero, service index, five sections, linked capabilities and CTA | `page-services.php` → `services-content.php`, `services.js` → `services-scene.js` |
| Service destinations | Link to five category overviews and in-page capabilities | `dan_service_url()`, `dan_subservice_url()`; configured sub-service destinations take precedence |
| Dedicated service pages | Render editable hero, capabilities, benefits, concept, process, FAQs and inquiry content | `page-service-detail.php` → `service-catalogue.php`, `service-routes.php`, `assets/service-catalogue.json` |
| Original Creative Digital Experiences Lab | Linked from the 2D category overview; the Lab retains its shared canvas and story | `page-creative-digital-experiences.php` → `page-experience.php` and `experience-content.php`; `experience.js` → `experience-lab.js` |
| Internal page motion | Uses editorial effects with GSAP and ScrollTrigger, plus page-specific modules | `functions.php` → `assets/js/editorial.js` and bundled libraries |
| General WordPress views | Render the title and singular content or excerpt and pagination | `index.php` |
| Inquiry | Sends validated submissions to the configured recipient | `editorial-contact.php` → WordPress `admin-post.php` → `inquiry.php` → `wp_mail()` → one-time notice at `#inquiry-status` |
| Review evidence | Records prior frame captures, alignment and layout tests | Archived digital-amplify-new review directories and phase artifacts at C:/Users/WebTeam Haseeb/Documents/Digital Amplify/digital-amplify-new |

## Data and status relationships

- The local site uses query-string permalinks. The homepage menu and footer can link to homepage anchors even when a same-named published page exists. Use WordPress-generated URLs when linking by page.
- Published portfolio projects replace the bundled exhibition examples. The separate featured handoff remains editable through the Featured work Customizer section.
- Published Client Stories populate the optional quote section. Published Team Profiles populate the optional Studio team section. Portfolio Projects, Client Stories and Team Profiles all had zero published entries locally on 2026-12-11.
- The five existing category IDs are children of Services (ID 10). The 30 earlier capability records retain their URLs as legacy content. Local catalogue URLs use /index.php/services/ slug paths and legacy ID links.
- Inquiry delivery depends on the enabled setting, a valid recipient, WordPress mail transport and inbox delivery. The local form is currently unavailable for sending.
- Earlier Awakening, portal, tunnel, gallery, ecosystem and feature modules are retained in the theme. `README.txt` documents their historical progress values and asset contracts. Follow the current homepage enqueue chain for UNBOUND behavior.
- The GitHub source snapshot groups the active theme and the review workspace under their existing directory names so their relative links remain usable.

- Local review evidence retains recordings, notes, timing summaries and alignment results. Raw traces and extracted video frames are available in GitHub commit 3e138d682af7fbbb4fed4190b1507d4eee2b75b0.

## Current navigation and visual modules

- Shared header → navigation.php → one Home link, About, the five-service mega menu, Portfolio (Work ID 8), Contact and the project CTA.
- Service resolver → five premium pages → capability anchors, optional portfolio examples and inquiry with category preselection.
- Portfolio page → existing Portfolio Projects, labeled concept studies and optional project video.
- 3D & Motion → on-demand premium-sculpture.js → bundled Three.js. The mega menu uses WebP imagery and CSS transitions.
- The original Experience Lab remains a separate view of its existing category. Heading, overview and image overrides remain WordPress-editable.

- Creative Digital Experiences (ID 14): existing catalogue route -> page-premium-service.php -> creative-experiences-editorial.php. It consumes existing service metadata, capability records and media, links to the original Lab and hands project inquiries to the existing homepage form.
