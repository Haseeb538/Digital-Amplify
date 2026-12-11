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
    Theme -->|uses index.php for| Other["Sample Page, Work, Contact and four service records"]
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
    Services -->|links to dedicated implementation| Experience
    Services -->|keeps placeholder categories on| Hub["Web Design, Branding, 3D Motion and Growth hub anchors"]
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
| Shared styles | Provide baseline, editorial, quality and palette layers | `style.css`, `assets/editorial.css`, `assets/quality.css`, `assets/brand-colors.css` |
| Homepage | Composes the cinematic stage and editorial continuum | `front-page.php` → `portfolio-panel.php`, `editorial-home.php` |
| UNBOUND | Builds and animates the chamber, gate, corridor and laboratory | `assets/js/unbound.js` → bundled Three.js and homepage CSS |
| Cinematic handoff | Maps the four projected screen corners to the live link with a CSS homography, then releases it into native flow | `unbound.js` → `handoff.js` → `portfolio-panel.php` and `assets/handoff.css`; normal-flow panel on narrow screens or reduced motion |
| Featured work | Supplies the project name and artwork to both the 3D display and HTML panel | `portfolio-content.php` → Featured work Customizer settings → Vanta Form defaults |
| Exhibition | Renders additional work after the feature | `portfolio-panel.php` → `editorial-work.php` → `dan_work` published records or Serein, Meridian and Offgrid examples |
| Editorial continuum | Composes Studio, Expertise, Process, optional Client Stories and Contact | `editorial-home.php` → `editorial-content.php` and `editorial-contact.php` |
| Lower homepage motion | Coordinates native scroll, the SVG route and responsive layout | `assets/js/homepage-motion.js`, `assets/js/below-hero.js`, `assets/below-hero.css`; motion-aware behavior |
| Studio | Preserves page body and adds hero, story, philosophy, mission, vision, optional team, approach and CTA | `page-studio.php` → `page-about.php` → `about-content.php`, `dan_team`, `about.js` → `about-scene.js` |
| Services | Renders the hero, service index, five sections, linked capabilities and CTA | `page-services.php` → `services-content.php`, `services.js` → `services-scene.js` |
| Service destinations | Resolve to published substantive pages or Services hub sections | `dan_service_url()`; sub-services prefer a configured URL, then published matches |
| Creative Digital Experiences | Renders Beyond the Screen with a shared canvas for the Lab and Imagine / Experiment / Experience story | `page-creative-digital-experiences.php` → `page-experience.php` and `experience-content.php`; `experience.js` → `experience-lab.js` |
| Internal page motion | Uses editorial effects with GSAP and ScrollTrigger, plus page-specific modules | `functions.php` → `assets/js/editorial.js` and bundled libraries |
| General WordPress views | Render the title and singular content or excerpt and pagination | `index.php` |
| Inquiry | Sends validated submissions to the configured recipient | `editorial-contact.php` → WordPress `admin-post.php` → `inquiry.php` → `wp_mail()` → one-time notice at `#inquiry-status` |
| Review evidence | Records prior frame captures, alignment and layout tests | Sibling `digital-amplify-new` review directories and phase artifacts |

## Data and status relationships

- The local site uses query-string permalinks. The homepage menu and footer can link to homepage anchors even when a same-named published page exists. Use WordPress-generated URLs when linking by page.
- Published portfolio projects replace the bundled exhibition examples. The separate featured handoff remains editable through the Featured work Customizer section.
- Published Client Stories populate the optional quote section. Published Team Profiles populate the optional Studio team section. Portfolio Projects, Client Stories and Team Profiles all had zero published entries locally on 2026-12-11.
- The four additional service category records are published with placeholder copy. The resolver routes visitors to hub anchors until the records have substantive content. Creative Digital Experiences is the implemented service detail page.
- Inquiry delivery depends on the enabled setting, a valid recipient, WordPress mail transport and inbox delivery. The local form is currently unavailable for sending.
- Earlier Awakening, portal, tunnel, gallery, ecosystem and feature modules are retained in the theme. `README.txt` documents their historical progress values and asset contracts. Follow the current homepage enqueue chain for UNBOUND behavior.
- The GitHub source snapshot groups the active theme and the review workspace under their existing directory names so their relative links remain usable.
