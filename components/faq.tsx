import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

const faqs = [
  {
    id: "what-is",
    question: "What is Protato?",
    answer:
      "Protato is a motion studio for iPhone, iPad, and Mac. The device is the object you design around. Type, layout, motion, and export live in the same composition.",
  },
  {
    id: "export",
    question: "What can I export?",
    answer:
      "Stills export as PNG or JPEG. Video exports as MP4 at 24, 30, or 60 frames per second, with a short edge of 720, 1080, or 1440.",
  },
  {
    id: "pricing",
    question: "How does the free version work?",
    answer:
      "The first launch includes 20 export credits. Protato Pro removes the export limit. Pro is $4.99 a month, $29.99 a year, or $49.99 once.",
  },
  {
    id: "account",
    question: "What does Sign in with Apple do?",
    answer:
      "Sign in with Apple keeps your account, through CloudKit. Projects stay on the device. Protato does not sync project files between your phone and your Mac.",
  },
  {
    id: "agents",
    question: "Can an agent edit a project?",
    answer:
      "On Mac, Claude Code, Codex, or Cursor can edit the project you have open. Those edits share the project's undo history. The connection is Mac only.",
  },
  {
    id: "devices",
    question: "Which devices can I mock up?",
    answer:
      "iPhone 15 Pro Max, iPhone 17, iPhone 17 Air, iPhone 17 Pro Max, iPad and MacBook Pro, each in its real colors.",
  },
  {
    id: "recordings",
    question: "Can I use my own screen recording?",
    answer:
      "Yes. Import a screenshot for a still, or a screen recording to play on the device screen in a video.",
  },
  {
    id: "video",
    question: "Can I make a promo video?",
    answer:
      "Yes. Animate the device, text and lights on the timeline, use ready-made moves like Orbit or Hero Reveal, and export an MP4 at 24, 30 or 60 fps.",
  },
  {
    id: "out-of-credits",
    question: "What happens when my 20 free exports run out?",
    answer:
      "You can keep editing and previewing. To export again, upgrade to Protato Pro for unlimited exports.",
  },
  {
    id: "sync",
    question: "Do projects sync between iPhone and Mac?",
    answer:
      "No. Projects stay on the device where you made them. Your Apple ID keeps your account and Pro access on both.",
  },
  {
    id: "skills",
    question: "Do I need 3D experience?",
    answer:
      "No. You place a device, set an angle, and design the frame around it. The preview is the composition you export.",
  },
]

export function FaqSection() {
  return (
    <section className="mx-auto mt-32 max-w-[1120px] px-6 md:mt-40">
      <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">
        Questions
      </h2>
      <Accordion type="single" collapsible className="mt-8 border-t border-white/8">
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id} className="border-b border-white/8">
            <AccordionTrigger className="py-5 text-left text-lg font-medium hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-[62ch] pb-5 text-base leading-relaxed text-[#a1a1aa]">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
