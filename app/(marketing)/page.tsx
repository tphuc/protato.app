import Link from "next/link";
import { PhoneCarousel } from "./phone-carousel";
import Guides from "./guides";
import PricingCard from "./pricing";
import Footer2 from "./footer";
import Backlinks from "./backlinks";
import { StudioTour } from "./studio-tour";
import { FaqSection } from "@/components/faq";
import { iosAppId, macAppId } from "../config";

const macUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${macAppId}`;
const iosUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${iosAppId}`;

const eyebrow = "text-sm font-medium uppercase tracking-[0.14em] text-[#a78bfa]";
const h2 =
  "text-[clamp(2rem,4.2vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em]";
const lead = "mt-4 max-w-[40rem] text-lg leading-relaxed text-[#a1a1aa]";
const section = "mx-auto mt-28 max-w-[1120px] px-6 md:mt-36";
const serif = "font-[family-name:var(--font-serif-display)] italic font-normal";

const outputs = [
  {
    title: "App Store screenshots",
    body: "Put your real screen on a 3D iPhone, iPad or Mac, add a headline, pick a background and export a set that stops the scroll.",
    href: "/guides/your-first-app-store-screenshot",
    cta: "Make a screenshot",
    img: "/marketing/card-screenshots.webp",
    chip: "PNG · JPEG",
    alt: "Two 3D iPhones showing the Protato app beside the headline Screens that sell the app, on a soft peach and lavender background.",
  },
  {
    title: "Promo videos",
    body: "Animate the device and the type on a timeline. Export a short MP4 for your landing page, the App Store or a launch post.",
    href: "/guides/make-app-promo-video",
    cta: "Make a promo video",
    img: "/marketing/card-video.webp",
    video: "/marketing/card-video.mp4",
    chip: "MP4 · up to 1440p",
    alt: "A looping clip of a timeline with colored clips and a red playhead sweeping across it, under the headline Motion that ships and a play button.",
  },
  {
    title: "Social and web graphics",
    body: "Resize one project to 1:1, 4:5, 9:16 or 16:9. Export a PNG or JPEG for your launch thread, your hero section or your deck.",
    href: "/guides/social-media-graphics-app-launch",
    cta: "Make a launch kit",
    img: "/marketing/card-social.webp",
    chip: "1:1 · 4:5 · 9:16",
    alt: "The headline Post it everywhere beside three frames labeled 1:1, 4:5 and 9:16, with the 4:5 frame selected, on an orange to purple gradient.",
  },
];

const steps = [
  {
    n: "01",
    title: "Drop in your app",
    body: "Import a screenshot or a screen recording. It becomes the screen of a real 3D device.",
  },
  {
    n: "02",
    title: "Stage the shot",
    body: "Choose the device and color, set the angle, add light and a headline, then add motion if you want a video.",
  },
  {
    n: "03",
    title: "Export",
    body: "PNG or JPEG stills. MP4 at 24, 30 or 60 fps with a short edge of 720, 1080 or 1440.",
  },
];

const features = [
  {
    title: "Real 3D devices",
    body: "iPhone 15 Pro Max, 17, 17 Air and 17 Pro Max, iPad and MacBook Pro, in their real colors.",
    wide: true,
  },
  {
    title: "A hand in the frame",
    body: "Show a 3D hand holding, tapping or presenting the phone. Pick the skin tone and the look.",
  },
  {
    title: "Studio lighting",
    body: "Place spotlights, animate them, and let the screen cast a soft glow. Add a 3D shadow floor under the device.",
  },
  {
    title: "Timeline motion",
    body: "Keyframes with easing, plus ready-made moves: Float, Tilt, Orbit, Hero Reveal, Corkscrew, Flip and more.",
    wide: true,
  },
  {
    title: "Type that moves",
    body: "Put text behind or in front of the device. Animate it with typewriter, reveal, shimmer, pop or rise.",
  },
  {
    title: "Scenes",
    body: "Build a multi-scene film in one project, with background transitions between scenes.",
  },
  {
    title: "Shapes, vectors and icons",
    body: "Draw shapes and paths, place SVG icons, and add glass, blur, grain and glow.",
  },
  {
    title: "Components",
    body: "Turn a group of layers into a component and reuse it across scenes.",
  },
  {
    title: "Finishing effects",
    body: "Color finish, soft focus, highlight glow, lens fringe and edge shade across the whole project.",
  },
];

const audiences = [
  {
    who: "Indie developers",
    pain: "You'd rather ship code than push pixels.",
    win: "Get a launch-ready screenshot set and a promo clip in one sitting.",
  },
  {
    who: "Founders",
    pain: "Landing page, deck and launch post all need visuals this week.",
    win: "One project, resized for every channel.",
  },
  {
    who: "Designers",
    pain: "Flat Figma frames don't show how the product feels.",
    win: "Present your UI on real devices with proper light and material.",
  },
  {
    who: "Marketers",
    pain: "Waiting on a motion designer slows every campaign.",
    win: "Make the 15-second product clip yourself.",
  },
];

const comparison = [
  { row: "Time to first export", protato: "Minutes", flat: "Minutes", pro3d: "Hours or days" },
  { row: "Real 3D device, light and shadow", protato: "Yes", flat: "No", pro3d: "Yes" },
  { row: "Built-in timeline and motion presets", protato: "Yes", flat: "Limited", pro3d: "Yes" },
  { row: "Learning curve", protato: "Low", flat: "Low", pro3d: "Steep" },
  { row: "An AI agent can edit your project", protato: "Yes, on Mac", flat: "No", pro3d: "No" },
];

export default function Home() {
  return (
    <div className="bg-[#08090a] text-[#f4f4f5]">
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(124,58,237,0.35),transparent_70%),radial-gradient(40%_35%_at_85%_30%,rgba(249,115,22,0.18),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-[1120px] px-6 pt-20 pb-16 text-center md:pt-28">
            <p className={eyebrow}>Protato 2.0 · Mac, iPhone and iPad</p>
            <h1 className="mx-auto mt-5 max-w-[20ch] text-[clamp(2.5rem,6.5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Launch videos and App Store shots, from one <span className={serif}>3D studio.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[40rem] text-lg leading-relaxed text-[#a1a1aa] md:text-xl">
              Put your app on a real 3D iPhone, iPad or Mac. Add type, light and motion on a timeline. Export screenshots, promo videos and social clips in minutes. No Blender, no After Effects.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <a
                href={macUrl}
                className="rounded-full bg-[#f4f4f5] px-6 py-3 text-base font-medium text-[#08090a] transition-transform hover:scale-[1.03]"
              >
                Download for Mac
              </a>
              <a
                href={iosUrl}
                className="rounded-full border border-white/15 px-6 py-3 text-base text-[#f4f4f5] transition-colors hover:bg-white/5"
              >
                Download for iPhone
              </a>
            </div>
          </div>

          <div className="relative mx-auto mt-16 max-w-[1120px] px-6 md:mt-20">
            <div className="relative">
              <img
                src="/marketing/studio-main.webp"
                alt="The Protato Mac studio: layers on the left, a two-phone launch composition in the center, the inspector on the right and the timeline below."
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* Phone showcase */}
        <section className="relative overflow-hidden px-6 pb-4 pt-20 pb-16 text-center md:pt-28">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed]/25 blur-[140px]" aria-hidden="true" />
          <p className="relative text-sm font-medium uppercase tracking-[0.2em] text-[#a78bfa]">On iPhone too</p>
          <h2 className="relative mx-auto mt-4 max-w-2xl text-balance text-4xl font-medium tracking-tight text-[#f4f4f5] md:text-6xl">
            Your studio, <span className="font-[family-name:var(--font-serif-display)] italic">in your pocket.</span>
          </h2>
          <PhoneCarousel />
        </section>

        {/* Outputs */}
        <section className={`${section} pt-10 md:pt-16`}>
          <p className={eyebrow}>What you can make</p>
          <h2 className={`mt-3 max-w-[22ch] ${h2}`}>
            Three kinds of launch assets, <span className={serif}>one project.</span>
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {outputs.map((o) => (
              <Link
                key={o.title}
                href={o.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101112] transition-colors hover:border-white/25"
              >
                <div className="relative">
                  {"video" in o && o.video ? (
                    <video
                      src={o.video}
                      poster={o.img}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-label={o.alt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <img src={o.img} alt={o.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  )}
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur">{o.chip}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium">{o.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#a1a1aa]">{o.body}</p>
                  <span className="mt-5 text-sm text-[#a78bfa] group-hover:underline">{o.cta} →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className={section}>
          <p className={eyebrow}>How it works</p>
          <h2 className={`mt-3 ${h2}`}>
            From screenshot to <span className={serif}>finished asset</span> in three steps.
          </h2>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="bg-[#0d0e10] p-8">
                <p className="font-mono text-sm text-[#a78bfa]">{s.n}</p>
                <h3 className="mt-4 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Studio tour */}
        <section className={section}>
          <p className={eyebrow}>The Mac studio</p>
          <h2 className={`mt-3 max-w-[20ch] ${h2}`}>
            A proper editor, <span className={serif}>not a template.</span>
          </h2>
          <p className={lead}>
            Layers on the left, a live 3D canvas in the middle, an inspector on the right and a timeline underneath.
          </p>
          <div className="mt-10">
            <StudioTour />
          </div>
        </section>

        {/* Feature grid */}
        <section id="features" className={`${section} scroll-mt-24`}>
          <p className={eyebrow}>What's in Protato 2.0</p>
          <h2 className={`mt-3 max-w-[22ch] ${h2}`}>
            Everything between the screenshot and the <span className={serif}>export.</span>
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className={`rounded-2xl border border-white/10 bg-[#101112] p-7 ${
                  f.wide ? "md:col-span-2" : ""
                }`}
              >
                <h3 className="text-lg font-medium">{f.title}</h3>
                <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-[#a1a1aa]">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Agents */}
        <section className={section}>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(70%_80%_at_0%_0%,rgba(124,58,237,0.22),transparent_60%),#0d0e10] p-8 md:p-14">
            <p className={eyebrow}>Agents · Mac only</p>
            <h2 className={`mt-3 max-w-[20ch] ${h2}`}>
              Tell your agent. <span className={serif}>Watch it build.</span>
            </h2>
            <p className={lead}>
              Claude Code, Codex and Cursor can edit the project you have open: add devices, write headlines, set motion and export. Every change lands in the same undo history, so you stay in control.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/40 p-5 font-mono text-sm leading-relaxed text-[#d4d4d8]">
                <p className="text-[#71717a]">You</p>
                <p className="mt-1">
                  Make a 6-second launch clip. iPhone 17 Pro Max, headline "Your week, on repeat.", slow orbit, purple-to-orange mesh background.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-5 text-sm leading-relaxed text-[#a1a1aa]">
                <p className="font-mono text-[#71717a]">Protato</p>
                <ul className="mt-2 space-y-1.5">
                  <li>Added the device and set the angle</li>
                  <li>Set the mesh background and a spotlight</li>
                  <li>Added the headline with a reveal entrance</li>
                  <li>Added an orbit move over 6 seconds</li>
                </ul>
              </div>
            </div>
            <p className="mt-8">
              <Link href="/guides" className="text-sm text-[#a78bfa] hover:underline">
                Read the guides →
              </Link>
            </p>
          </div>
        </section>

        {/* Mac + iPhone */}
        <section className={`${section} grid items-center gap-10 md:grid-cols-[1fr_minmax(0,420px)]`}>
          <div>
            <p className={eyebrow}>Mac and iPhone</p>
            <h2 className={`mt-3 ${h2}`}>
              Start wherever <span className={serif}>you are.</span>
            </h2>
            <p className={lead}>
              The iPhone app has the same studio, fitted to touch: a timeline, a layer stack and every export option. Projects stay on the device you made them on, and your Apple ID keeps your account and Pro access on both.
            </p>
          </div>
          <img
            src="/marketing/phones-pair.webp"
            alt="Two 3D iPhones side by side showing the Protato app: the timeline on the left and mesh gradient colors on the right."
            width={1000}
            height={1040}
            loading="lazy"
            className="mx-auto w-full max-w-[460px]"
          />
        </section>

        {/* Audience */}
        <section className={section}>
          <p className={eyebrow}>Who it's for</p>
          <h2 className={`mt-3 max-w-[22ch] ${h2}`}>
            Built for people who <span className={serif}>ship</span>, not render.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div key={a.who} className="rounded-2xl border border-white/10 bg-[#101112] p-6">
                <h3 className="text-lg font-medium">{a.who}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#71717a]">{a.pain}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">{a.win}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className={section}>
          <p className={eyebrow}>Compare</p>
          <h2 className={`mt-3 max-w-[22ch] ${h2}`}>
            3D quality without the <span className={serif}>3D learning curve.</span>
          </h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#101112] text-[#a1a1aa]">
                <tr>
                  <th className="p-4 font-normal"> </th>
                  <th className="p-4 font-medium text-[#f4f4f5]">Protato</th>
                  <th className="p-4 font-normal">Flat mockup tools</th>
                  <th className="p-4 font-normal">Blender or After Effects</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((c) => (
                  <tr key={c.row} className="border-t border-white/10">
                    <td className="p-4 text-[#d4d4d8]">{c.row}</td>
                    <td className="p-4 font-medium text-[#a78bfa]">{c.protato}</td>
                    <td className="p-4 text-[#a1a1aa]">{c.flat}</td>
                    <td className="p-4 text-[#a1a1aa]">{c.pro3d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-28 md:mt-36">
          <Guides />
        </div>
        <PricingCard />
        <FaqSection />

        {/* Final CTA */}
        <section className={`${section} mb-8`}>
          <div className="rounded-3xl border border-white/10 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(124,58,237,0.3),transparent_70%),#0d0e10] px-6 py-16 text-center md:py-24">
            <h2 className={`mx-auto max-w-[18ch] ${h2}`}>
              Make your next launch <span className={serif}>look expensive.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[34rem] text-lg text-[#a1a1aa]">
              Download Protato and export your first screenshot or video today. 20 exports are free.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <a href={macUrl} className="rounded-full bg-[#f4f4f5] px-6 py-3 text-base font-medium text-[#08090a]">
                Download for Mac
              </a>
              <a href={iosUrl} className="rounded-full border border-white/15 px-6 py-3 text-base text-[#f4f4f5] hover:bg-white/5">
                Download for iPhone
              </a>
            </div>
          </div>
        </section>
      </main>
      <Backlinks />
      <Footer2 />
    </div>
  );
}
