import Link from "next/link"

const featuredGuides = [
    {
        category: "Getting started",
                    title: "How to make App Store screenshots",
        description:
            "Create a device mockup with your screenshot, add a background and headline, and export a finished image in six steps.",
        href: "/guides/your-first-app-store-screenshot",
    },
    {
        category: "Platform",
                    title: "How to create an iPhone mockup from a screenshot",
        description:
            "Choose the right iPhone model, import your screenshot, adjust lighting, and export a polished 3D device image.",
        href: "/guides/create-iphone-mockup",
    },
    {
        category: "Reference",
        title: "App Store screenshot sizes 2026",
        description:
            "Complete reference for every required dimension and format spec for iPhone, iPad, and Google Play.",
        href: "/guides/app-store-screenshot-sizes",
    },
    {
        category: "Workflow",
                    title: "App Store screenshot design",
        description:
            "Save your full scene — devices, camera angle, lighting, and materials — as a reusable preset for consistent campaigns.",
                    href: "/guides/text-overlays-and-branding",
    },
    {
        category: "Web",
        title: "SaaS landing page mockups",
        description:
            "Build hero shots, feature mockups, and ecosystem images ready for web dev handoff.",
        href: "/guides/mockups-for-saas-landing-page",
    },
    {
        category: "Marketing",
        title: "Social media launch graphics",
        description:
            "Design a complete social launch kit for Instagram, Twitter, and LinkedIn from one master mockup.",
        href: "/guides/social-media-graphics-app-launch",
    },
    {
        category: "Web",
                    title: "App Store screenshot examples",
                    description:
                        "Learn the design patterns behind clear App Store screenshot sets and when a mockup or flat UI is the right choice.",
                    href: "/guides/3d-mockup-vs-flat-screenshot",
    },
    {
        category: "Video",
        title: "App promo video in minutes",
        description:
            "Create a cinematic promo video with keyframe animation, camera orbits, screen recordings, and timed text overlays.",
        href: "/guides/make-app-promo-video",
    },
]

export default function Guides() {
    return (
        <section className="mx-auto max-w-[1120px] px-6">
            <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">
                Guides
            </h2>
            <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-[#a1a1aa]">
                Walk through a project with Protato open, from the first device to a still or a short film.
            </p>

            <div className="mt-8 grid border-t border-white/8 md:grid-cols-2 md:gap-x-16">
                {featuredGuides.map((guide) => (
                    <Link
                        key={guide.href}
                        href={guide.href}
                        className="block border-b border-white/8 py-6"
                    >
                        <p className="text-sm text-[#71717a]">{guide.category}</p>
                        <h3 className="mt-2 text-lg font-medium">{guide.title}</h3>
                        <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-[#a1a1aa]">
                            {guide.description}
                        </p>
                    </Link>
                ))}
            </div>

            <p className="mt-8">
                <Link href="/guides" className="text-sm text-[#a1a1aa] hover:text-[#f4f4f5]">
                    All guides
                </Link>
            </p>
        </section>
    )
}
