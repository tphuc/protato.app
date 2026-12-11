# Protato 2.0 landing page: revamp plan

Written 2026-12-11. Based on the working tree (uncommitted minimal redesign), the Protato MCP capability list, and the 2.0 screenshots in `protato-marketing/screenshots`.

## 1. Diagnosis

**Design**
- The page is almost all black with 4 giant, near-identical hero renders. Nothing shows what Protato *does*. There is no moment of "oh, that's the product".
- Section rhythm is the same everywhere (big H2, one paragraph, one image). No variety, no proof, no interaction.
- The real app UI (layers, timeline, inspector, motion presets) appears once, as a flat screenshot with three one-line captions.
- The hero render is a grey placeholder card ("Friday / The release, framed.") on a phone. It looks like a stub, not a launch asset.
- No video or motion on a page selling a *motion* studio.

**Copy**
- Abstract, poetic lines ("The line sits in front", "Leaned back", "The device is the object") say nothing to a buyer. Section titles are not benefits.
- Only 4 short capability cards for a product that grew a lot in 2.0.
- No audience, no use cases, no social proof, no comparison, no "how it works". The old use-cases, ios-features and mac-features components were dropped, not replaced.
- Pricing says only "removes the limit". It never says what Pro unlocks.
- Three guide-style CTAs, no secondary conversion path.

**Accuracy (check each against the shipping app before publishing)**
- "Device / Type / Motion / Export" undersells 2.0. Missing entirely: multi-scene projects, shapes and vectors, glass and effects, components, 3D hand holding the device, scene lighting with animated lights, motion presets and transitions, project-wide effects, per-element animation presets (typewriter, reveal, shimmer).
- Export: MCP reports PNG/JPEG stills and MP4 at 24/30/60 fps, short edge 720/1080/1440. Page matches this. Old pages said "4K" and "18+ devices". The MCP lists 15 device models, so drop any "18+" claim until counted.
- "Preview is the film" and "Same project, phone layout": the FAQ says projects do not sync between phone and Mac. "Same project" will be read as sync. Reword.
- Agents: Claude Code / Codex / Cursor edit "the project you have open" is accurate and is Protato's most distinctive 2026 angle. It is currently buried in one paragraph.
- Meta description and OG image need to match the new positioning.

## 2. Positioning for 2026

**Category:** motion studio for app launches. Not "mockup generator", which is crowded and commoditized by free templates.

**Headline options (test A/B):**
1. *Launch videos and App Store shots, from one 3D studio.*
2. *Make your app launch look like a studio shot it.*
3. *The motion studio for app launches. On Mac and iPhone.*

**Subhead:** Put your app on a real 3D iPhone, iPad or Mac. Add type, lighting and motion on a timeline. Export App Store screenshots, promo videos and social clips in minutes. No Blender, no After Effects.

**Primary CTA:** Download for Mac (Mac App Store). **Secondary:** iPhone. **Tertiary:** "Watch the 40s demo".

**Three differentiators to hammer:**
1. *Real 3D, not flat frames.* PBR materials, studio lighting, a hand holding the phone, soft 3D shadows.
2. *Motion built in.* Timeline, presets (Hero Reveal, Orbit, Corkscrew, Flip…), per-text animations, scene transitions.
3. *Agent-ready.* Tell Claude Code, Codex or Cursor what to build and watch it land in your open project, with one undo history.

## 3. Page architecture

| # | Section | Job | Content |
|---|---------|-----|---------|
| 1 | Nav | Orient | Product, Use cases, Agents, Pricing, Guides, Blog. Sticky Download button. |
| 2 | Hero | Hook | H1 + subhead + two CTAs + **looping 10s product video** (autoplay, muted, poster). Under it: "Free to start · 20 exports · Mac & iPhone". |
| 3 | Proof strip | Trust | App Store rating and count (only real numbers), "Built with RealityKit + Metal", logos of apps made with it, if any. Do not invent. |
| 4 | "Three outputs" | Value | Three cards: **App Store screenshots**, **Promo videos**, **Social & landing-page graphics**. Each: one outcome sentence, one real output image, link to its guide. |
| 5 | How it works | Clarity | 3 steps with real UI crops: 1 Drop in your screenshot or screen recording. 2 Stage it: device, light, type, motion. 3 Export PNG, JPEG or MP4. |
| 6 | Studio tour | Depth | Tabbed or scroll-linked, full-width Mac UI screenshot with 5 callouts: Layers · Timeline · Inspector · Lighting · Components. |
| 7 | Feature grid (2.0) | Breadth | 9 tiles (below). |
| 8 | Motion showcase | Wow | 3 short looping clips: Hero Reveal, Orbit, scene transition. Caption each with the preset name. |
| 9 | Agents on Mac | Differentiator | Split layout: left, a prompt ("Build a 6-second launch video, headline 'Your week, on repeat.'"); right, the result in Protato. Copy: "Your agent edits the project you have open. Every change goes through undo." Note it is Mac only. |
| 10 | Mac + iPhone | Reach | Side-by-side devices. Honest line: "Start on either. Projects stay on the device you made them on." |
| 11 | Who it's for | Fit | Indie devs, founders, designers, marketers. One pain line + one outcome each. Reuse `marketing/personas.md` language. |
| 12 | Comparison | Decision | Protato vs "Figma + mockup plugin" vs "Blender/After Effects": time to first export, real 3D, video, agent control, price. Keep claims verifiable and unbranded if unsure. |
| 13 | Pricing | Convert | Free, Pro with a *feature list* and a lifetime anchor. |
| 14 | FAQ | Remove doubt | Expand from 6 to ~12 (below). |
| 15 | Final CTA | Close | Repeat hero CTA with a result image. |
| 16 | Footer | Navigate | Product, Guides, Legal, Contact, social. |

### Feature grid copy (draft, verify against app)
1. **Real 3D devices.** iPhone 15 Pro Max, 17, 17 Air, 17 Pro Max, iPad, MacBook Pro, in their real colors.
2. **Hand in frame.** A 3D hand holds, taps or lays the phone flat. Four skin tones and four looks.
3. **Studio lighting.** Spotlights you can move and animate. Screen glow, soft 3D shadow floor.
4. **Timeline motion.** Keyframes, easing, ready-made moves like Hero Reveal, Orbit and Corkscrew.
5. **Type that moves.** Typewriter, reveal, shimmer, pop and rise, per word or per letter. Behind or in front of the device.
6. **Scenes.** Chain up to 100 scenes with background transitions. One project, a whole launch film.
7. **Shapes, vectors, SVG icons.** Draw, place and animate. Glass, blur, grain and glow built in.
8. **Components.** Build a block once, reuse it across scenes and projects.
9. **Finish effects.** Color finish, soft focus, highlight glow, lens fringe, edge shade, for the last 5 percent.

### Pricing copy
- **Free:** 20 export credits, full studio.
- **Pro:** unlimited exports on iPhone and Mac. List what that unlocks (check the app). Monthly $4.99, yearly $29.99 (highlight "save 50%"), lifetime $49.99 (label "best for indie devs").
- Add: "Cancel anytime in App Store settings."

### FAQ additions
Which devices are supported? · Can I use my own screen recording? · Do I need 3D or video skills? · Can I make App Store preview videos? (check Apple spec compliance) · What export sizes and formats? · Does it work offline? · Is my project data private? · Do projects sync between iPhone and Mac? · Which agents work with it, and how do I connect one? · What happens when my 20 credits run out? · Refunds and cancelation.

## 4. Design direction (2026 SaaS)

- **Mood:** dark studio canvas, but with *color from the product*, not flat black. Use the purple/magenta/orange gradients already in the app screenshots as section accents.
- **Type:** one display face with character (e.g. Instrument Serif for 1 to 2 accent words per heading, paired with Inter/Geist). Headlines 56 to 72px, body 17 to 18px.
- **Layout:** bento grid for features, full-bleed media bands, alternating split sections. Avoid the current "title, para, image" repeat.
- **Motion:** hero video, scroll-linked studio tour, subtle hover tilt on device cards. Respect `prefers-reduced-motion`. Use `<video>` with AVIF/WebP posters, not GIFs.
- **Light surfaces:** one light section (pricing or use cases) to break the black.
- **Performance:** hero video under 2 MB (H.264 + WebM), lazy-load below the fold, keep LCP under 2.5s.
- **Accessibility:** contrast 4.5:1 for body on dark, real alt text, captions for any video with speech.

## 5. Asset list (build with Protato itself)

| Asset | Source | Notes |
|-------|--------|-------|
| Hero loop (10s, 16:9) | Protato Mac, exported MP4 | Phone + headline + hand, Hero Reveal then slow orbit |
| 3 output example images | Protato, PNG | App Store set, social post, landing hero |
| Studio tour screenshots | Already in `screenshots/` (Dec 11 captures) | Crop callouts, add numbered pins |
| Motion clips x3 | Protato Mac, MP4 | 3 to 4s each |
| Agent demo (15s screen recording) | Claude Code driving Protato via MCP | Strongest differentiator clip |
| OG image 1200x630 | Protato | Headline + device |
| Feature icons | Lucide, consistent stroke | |

Note: the Protato app currently has two open windows with unsaved projects. I have not touched them. Before generating assets through the MCP I will open a new window, or you tell me to reuse one.

## 6. Execution phases

1. **Copy and IA (0.5 day).** Lock headline, section copy, FAQ and pricing bullets above. Verify every claim in the app. Use `design:ux-copy` and `marketing:content-creation` skills for the final pass.
2. **Assets (1 to 1.5 days).** Hero loop, 3 outputs, 3 motion clips, agent demo, OG.
3. **Build (1.5 days).** New sections as components in `app/(marketing)/`, bento grid, video component, tabs for studio tour, comparison table. Keep Tailwind tokens, add a small token set in `globals.css`.
4. **QA (0.5 day).** Mobile at 375px, Lighthouse, reduced-motion, `apple-design` and `design:accessibility-review` passes.
5. **SEO and launch (0.5 day).** New title/meta, FAQ schema (JSON-LD), internal links to guides, `marketing:seo-audit`. Update sitemap and OG.
6. **Measure.** Add Vercel Analytics events on both Download buttons. Compare download clicks per visit before and after. A/B the hero headline.

## 7. Open questions for you
1. Is 20 free exports and the current price list final for 2.0?
2. Can I use real numbers (App Store rating, downloads) in the proof strip? If not, drop that strip.
3. Are Claude Code, Codex and Cursor the only supported agents, and is setup a one-click step?
4. Do you want the existing `use-cases`, `mac-features`, `ios-features` and `backlinks` components kept? They are unused in the new home page but still in the repo.
5. Keep the dark-only look, or add light mode?
