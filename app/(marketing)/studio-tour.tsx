const points = [
  {
    title: "Everything is a layer.",
    body: "Devices, text, shapes, spotlights and media sit in one stack you can reorder, lock and group. Chain scenes with background transitions to build a whole launch film in one project.",
  },
  {
    title: "Backgrounds with real depth.",
    body: "Solid colors, gradients, mesh gradients and images. Drag mesh points until the backdrop matches your brand, then let it transition between scenes.",
  },
  {
    title: "Move it. Turn it. Reveal it.",
    body: "Ready-made moves such as Float, Orbit, Hero Reveal and Corkscrew, or your own distance, rotation and easing per block. Text gets typewriter, reveal, shimmer and pop entrances.",
  },
]

export function StudioTour() {
  return (
    <div>
      <img
        src="/marketing/studio-mesh.webp"
        alt="The Protato Mac studio with the mesh gradient editor open over a project of two phones and a headline."
        loading="lazy"
        className="w-full rounded-2xl"
      />
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {points.map((p) => (
          <div key={p.title}>
            <h3 className="text-xl font-medium leading-tight tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-[#a1a1aa]">{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
