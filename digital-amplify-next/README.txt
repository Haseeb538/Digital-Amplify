Digital Amplify Next — Phase 1

The Awakening uses the registered original and clean chamber WebP plates
for desktop Canvas 2D compositing. The CSS poster remains the mobile,
reduced-motion and load-failure fallback. Replacing it in the Customizer
disables artwork-specific mattes and the hybrid renderer. The WordPress Customizer
can replace the fallback, set hero copy, upload a showreel and set the project
destination. Use the Primary menu location for WordPress-managed navigation.
Activation does not create or change pages.

The shared WebGL path requires both assets/media/awakening.glb and
assets/media/chamber.hdr. The GLB should contain the chamber, its baked
lighting and detailed physically based materials, plus these named nodes:

- Camera_Opening and Camera_Departure, both perspective cameras.
- Awakening_Sphere, with a centered origin and independently movable direct
  children named Shell_*. Each child uses a shell-centered local position
  pointing outwards. Node extras can set separation and levitation distances
  in scene units. Use a consistent scale and author both camera poses against
  the same chamber and sphere.
- Energy_Core with emissive PBR material, and an optional Core_Light.

The departure pose looks into the visible interior without entering the
tunnel. Target an original or commercially licensed chamber with baked
contact shadows, floor reflections and restrained atmospheric depth, and a
thick irregular bevelled metal shell with normal and roughness maps.
The fallback artwork is not a compositing background for a live model.

Assets
- Awakening desktop and mobile WebP are derived from an original artwork
  generated for this project with OpenAI's built-in image generator.
- Space Grotesk is distributed under SIL OFL 1.1.
- Three.js and GSAP are bundled with their respective licensing information.

The release archive uses digital-amplify-next as its top-level directory.


Phase 02 — Enter the Unknown

The current homepage maps its two chapters to 0.00–0.30 of master progress.
The Awakening remains at 0.00–0.15. The following ranges are approach
(0.15–0.18), opening (0.18–0.21), core entry (0.21–0.24), portal overlap
(0.24–0.27), and tunnel travel (0.27–0.30). The overlap first exposes the
same tunnel projection that remains after the shell leaves the frame.

portal-shell.webp is the inpainted open-shell key still registered against
the approved departure. portal-tunnel.webp is the generated tunnel plate.
The tunnel is a 9,072-triangle depth proxy with a projective texture. Its
camera uses 44 degrees vertical FOV and ends at (0, approximately -0.232,
-1.84) with no rotation, aligned to the plate opening at UV (0.50, 0.656).
Lighting and reflections in the shell and tunnel are carried by the plates.
Threading beyond 0.30 requires new geometry or projected coverage.

The desktop image fallback uses the same portal plate if WebGL is unavailable.
On mobile or reduced motion the tunnel is presented as a still with the
chapter copy. The custom poster setting bypasses the registered desktop
composite and also shows this still.
Phase 03 — Imagination Takes Shape

The master timeline now ends at 0.50. Chapter 02 retains its exact 0.30
camera pose. From 0.30 to 0.33 the same WebGL renderer draws the gallery
behind an expanding tunnel aperture; the camera advances from the existing
pose and the near tunnel edges move out of view. No extra WebGL context is
created. A still of each chapter is retained on mobile, reduced motion, or
when the gallery cannot activate on desktop.

The creative chamber is an original generated architectural plate.
The Vanta Form concept uses a generated architectural project image and
a generated four-part identity sheet. Its original website layout is built
with browser canvas typography and adapted for desktop, laptop, and phone.
The display bodies, keyboard deck, identity boards, packaging block,
motion sculpture and connecting paths are real-time geometry. The
interface layers and creative artwork are textures.

Camera endpoint at 0.50 in gallery coordinates, in scene units:
position (0.24, 0.01, -0.77), zero rotation, 44-degree vertical FOV.
Phase 04 can use this pose and the final object transforms.
Phase 04 — The Creative Universe

The master timeline ends at 0.70 in this build. The first three chapters
use their existing progress values. 0.50 is the exact gallery endpoint.
The pullback reveals the five service clusters around the original
Awakening sphere. The sphere is a transparent matte from the approved
poster, positioned on a 3D plane. Its orange floor spill is composited.
The chamber remains the original image plate. Devices, installations,
sculptures, and connection tubes are Three.js geometry in the same
renderer and camera used by the previous chapter.

The new assets are ecosystem-sphere.webp, an alpha-matted crop from the
approved artwork, and ecosystem-installation.webp, a generated installation
concept. The remaining display textures are built from existing Vanta Form
artwork and canvas graphics. Growth Marketing imagery is labeled as a
concept and the audience map contains no measured performance data.
Service links resolve to published WordPress pages or service descriptions
in this theme. The mobile and reduced-motion alternatives retain those
same destinations.

Phase 05 starting state, measured in gallery scene units at master 0.70:
- Camera position (3.75, 2.34, -4.90), Euler orientation (0, 0, 0) radians
  looking down negative Z, vertical FOV 44 degrees, authored aspect 1672:941.
  CSS covers the viewport and crops the side edges on narrower screens.
- Display rig center (3.87, 2.59, -10.78), Euler rotation
  (-0.055, -0.26, 0) radians, uniform scale 0.82.
- Bezel dimensions 4.75 x 2.80 x 0.17 local units. Visible texture area
  4.61 x 2.66 local units, approximately 3.780 x 2.181 world units.
- Screen art: five aligned 960 x 554 canvas textures from gallery.js,
  with the project image from assets/media/vanta-project.webp (1040 x 585).
  Image destination is x=0, y=55, w=960, h=454, center-cropped in Y.
  Overlaid type: Space Grotesk, left x=54. Headline baselines y=330.08
  and 406.08, 78 px, weight 700. Navigation baseline y=34.
  Source crop is approximately x=0 to 1040, y=47 to 538.
- Phase 04 stops on this display. HTML alignment and screen rotation
  into the portfolio belong to Phase 05.
Phase 05 — From Imagination to Impact

The master timeline reaches 1.00. The 0.70 camera and screen pose is
preserved. The camera advances from that pose, straightens the display,
and fits the complete screen with the 4.61 / 2.66 authored aspect.
The camera transfer accounts for the WebGL canvas being CSS cover-fitted
to the stage. The screen's four projected corners are exposed as
data-screen-corners on .tunnel-world just before handoff.

The HTML panel uses the same editable project data as the five canvas
texture layers. Appearance uses normalized 960 x 554 artboard coordinates,
including an image viewport of 960 x 454 at y=55, 65% / 50% image positioning,
fixed typography baselines, and the shared Space Grotesk font. Matte
margins preserve the full screen on nonmatching viewport ratios. The HTML
takes over at 0.935, becomes interactive at 0.96, and scrolls naturally
out with its sticky stage at 1.00. The WebGL update loop pauses while the
HTML is shown and resumes on reverse scrolling. The warm-up renders
representative tunnel, gallery, ecosystem and final frames to a small
offscreen target before the corresponding scroll state becomes active.

Customize > Featured work edits the shared project fields and artwork.
The case study is an explicitly identified concept with an in-page
destination. Mobile, reduced motion and WebGL failure use the same
functional HTML panel in normal document flow.
Phase 06 — Editorial homepage

The cinematic artboard and its editable data are retained. Additional
projects follow Selected Work in alternating editorial layouts. The
studio, expertise, process, contact, and footer continue below the
cinematic container. Editorial motion uses native scrolling and
ScrollTrigger; reduced motion uses an already-drawn process line.

WordPress editing
- Appearance > Customize > Featured work controls the original Vanta
  Form screen, live panel, and project detail copy.
- Portfolio Projects > Add New creates a project. Set a title, body,
  excerpt, and featured image. The Exhibition details box controls its
  discipline, concept label, and optional MP4 or WebM preview. Set Order
  for the exhibition sequence. Published projects replace the bundled
  example studies in the additional-work exhibition. Vanta Form stays
  in the featured handoff.
- Appearance > Customize > Editorial homepage controls the studio
  introduction, image, About URL, service copy, and five process stages.
- Client Stories > Add New uses the title for the name, the body for the
  quotation, the excerpt for the company and the featured image for an
  optional portrait or logo. The section only displays published entries
  with a name and quote.
- Appearance > Customize > Contact and social links controls the public
  contact information and social profiles. Set the inquiry recipient and
  configure and test the WordPress mail transport before enabling the
  inquiry sending switch. The form reports mail transport acceptance
  separately from inbox delivery.

Artwork
The new editorial-{serein,meridian,offgrid,studio}.webp files, plus their
480px counterparts, were generated as one four-panel contact sheet and
cropped to responsive WebP assets. It depicted an amber fragrance in
limestone packaging, orange headphones on volcanic rock, technical
outerwear against a misty cliff, and an imagined concrete studio with a
suspended orange light sculpture. These are conceptual visual assets.
Phase 7.1 — About Digital Amplify

The published Studio page uses page-studio.php, which loads the selectable
About Digital Amplify page template. The existing WordPress page content
renders in Our Story. The page URL, post content, and publish status remain
managed from Pages. Other pages can select the template in Page settings.

Appearance > Customize > About Digital Amplify edits the hero introduction,
story, three principles, mission, vision, approach copy and optional images.
Team Profiles > Add New uses the title for the name, excerpt for the position,
body for the biography and featured image for a genuine photograph. The
Social links box accepts LinkedIn, Instagram and a website. The team section
appears when at least one named profile is published.

The original generated About asset depicts three suspended, dark titanium
ribbons in a concrete gallery with orange floor lighting. Four optimized
WebPs supply the desktop plate, mobile crop and editorial detail sizes.
The sculpture uses image-based depth projection. The About scene loads on
larger screens with motion enabled and pauses when outside the viewport.
Phase 7.2 — Everything Connected

The original published Services page uses the page-services.php template.
Its editor content and URL are retained. The five original category records
remain published. They share a placeholder paragraph, so service links
resolve to the matching hub anchors until a category has substantive
content. Sub-service links first use a configured URL, then check for
a published substantive page under Services > category, category, or
the root. Otherwise the capability is listed on the hub. No new pages or
sub-service records are created by the theme.

Appearance > Customize > Services / Everything Connected edits the hero,
five sections, sub-service URLs, artwork, video previews and the final CTA.
Custom hero artwork uses the still layout. A custom service image replaces
that category's default illustrative artwork and, where applicable, its
default runtime demo.

The Services hero and clean background were generated as matching industrial
plates. The image-based hero masks move independently in Three.js.
The same renderer moves between the responsive device models and the
reflective motion sculpture. The four-image FORMA contact sheet supplies
the immersive installation, device fallback, identity and Instagram concept,
and illustrative campaign. These visuals are fictional. Runtime screens use
original canvas typography over the generated architectural artwork. The
small-screen and reduced-motion layouts retain the full editorial content.
Phase 7.3 — Beyond the Screen

The published Creative Digital Experiences record (local ID 14) uses
page-creative-digital-experiences.php to load page-experience.php.
Its editor content remains in place. The primary menu and shared service
resolver link to this implemented page. The other individual service pages
have not been developed in this phase.

Appearance > Customize > Creative Digital Experiences edits the hero,
capability copy, featured concept, technology text, FAQ questions and
answers, related destinations, and closing CTA. Pages > Creative Digital
Experiences still edits the preserved WordPress page body.

The wide generated hero depicts a chrome helix against a curved orange
display. The service contact sheet depicts a projected architectural site,
a configurator, a contour-line installation and generative titanium art.
Their desktop and mobile derivatives are named experience-*.webp.

The hero camera move is image-based. One shared Three.js canvas moves
between the Lab and the Imagine / Experiment / Experience story. The Lab
uses PBR materials, a small reflection texture, three selectable light
presets, a procedural metal braid, a solid orb and deterministic particles.
The reduced-motion variant starts paused and skips the live story.