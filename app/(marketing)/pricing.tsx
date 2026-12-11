import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { iosAppId, macAppId } from "../config"

const macUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${macAppId}`
const iosUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${iosAppId}`

const plans = [
  {
    value: "monthly",
    label: "Monthly",
    price: "$4.99",
    period: "/ month",
    note: "No export limit. Cancel any time in your App Store settings.",
  },
  {
    value: "annual",
    label: "Yearly",
    price: "$29.99",
    period: "/ year",
    note: "About $2.49 a month. Best value for ongoing launches.",
  },
  {
    value: "lifetime",
    label: "Lifetime",
    price: "$49.99",
    period: "once",
    note: "Pay once. Updates included. Best for indie developers.",
  },
]

export default function PricingCard() {
  return (
    <section id="pricing" className="mx-auto mt-32 max-w-[1120px] scroll-mt-24 px-6 md:mt-40">
      <h2 className="text-[clamp(2rem,4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">
        Pricing
      </h2>
      <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-[#a1a1aa]">
        Try the whole studio free. Protato Pro removes the export limit, on iPhone and Mac.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="flex flex-col rounded-3xl border border-white/10 bg-[#0d0e10] p-8 md:p-10">
          <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-[#a1a1aa]">Free</h3>
          <p className="mt-6 text-5xl font-medium tracking-[-0.03em]">
            $0
            <span className="ml-2 text-lg font-normal text-[#a1a1aa]">to start</span>
          </p>
          <p className="mt-3 max-w-[34ch] text-base leading-relaxed text-[#a1a1aa]">
            The full studio, with export credits included on first launch. Try every feature before you pay.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" aria-label="Export formats">
            {["PNG", "JPEG", "MP4"].map((f) => (
              <span key={f} className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wide text-[#d4d4d8]">
                {f}
              </span>
            ))}
          </div>

          <ul className="mt-8 space-y-3 border-t border-white/8 pt-8 text-sm text-[#d4d4d8]">
            {["All devices, lighting, text and motion tools", "PNG, JPEG and MP4 export", "Mac, iPhone and iPad"].map((t) => (
              <li key={t} className="flex gap-3">
                <Check />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col overflow-hidden rounded-3xl border border-[#8b5cf6]/40 bg-gradient-to-b from-[#1a1330] to-[#0d0e10] p-8 md:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#7c3aed]/25 blur-[90px]" aria-hidden="true" />
          <div className="relative flex items-center justify-between">
            <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-[#c4b5fd]">Protato Pro</h3>
            <span className="rounded-full bg-[#8b5cf6]/20 px-3 py-1 text-xs font-medium text-[#c4b5fd]">Unlimited exports</span>
          </div>
          <Tabs defaultValue="annual" className="relative mt-6">
            <TabsList className="h-auto gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
              {plans.map((plan) => (
                <TabsTrigger
                  key={plan.value}
                  value={plan.value}
                  className="rounded-full bg-transparent px-4 py-1.5 text-sm text-[#a1a1aa] shadow-none data-[state=active]:bg-white data-[state=active]:text-[#08090a]"
                >
                  {plan.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {plans.map((plan) => (
              <TabsContent key={plan.value} value={plan.value} className="mt-8">
                <p className="text-5xl font-medium tracking-[-0.03em]">
                  {plan.price}
                  <span className="ml-2 text-lg font-normal text-[#a1a1aa]">{plan.period}</span>
                </p>
                <p className="mt-3 text-base text-[#a1a1aa]">{plan.note}</p>
              </TabsContent>
            ))}
          </Tabs>
          <ul className="relative mt-8 space-y-3 border-t border-white/10 pt-8 text-sm text-[#e4e4e7]">
            {["Everything in Free", "No export limit", "Works across iPhone and Mac with the same Apple ID"].map((t) => (
              <li key={t} className="flex gap-3">
                <Check accent />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={macUrl}
          className="rounded-full bg-[#f4f4f5] px-5 py-2.5 text-sm font-medium text-[#08090a]"
        >
          Download for Mac
        </a>
        <a href={iosUrl} className="text-sm text-[#a1a1aa] hover:text-[#f4f4f5]">
          Download for iPhone
        </a>
      </div>
      <p className="mt-6 max-w-[46ch] text-sm text-[#71717a]">
        Prices are in USD, excluding VAT, and can vary by country. Subscriptions renew until canceled in your App Store settings.
      </p>
    </section>
  )
}

function Check({ accent = false }: { accent?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`mt-0.5 h-4 w-4 shrink-0 ${accent ? "text-[#a78bfa]" : "text-[#71717a]"}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3 8.5 3.2 3.2L13 4.8" />
    </svg>
  )
}
