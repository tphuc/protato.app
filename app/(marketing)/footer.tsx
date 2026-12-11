import { Discord, Instagram, Threads, X } from "@/components/icons"
import Link from "next/link"
import { iosAppId, macAppId } from "../config"

const macUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${macAppId}`
const iosUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${iosAppId}`

const columnLink = "text-sm text-[#a1a1aa] hover:text-[#f4f4f5]"

export default function Footer2() {
  return (
    <footer className="mt-32 border-t border-white/8 md:mt-40">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-sm font-medium text-[#f4f4f5]">Protato</p>
          <p className="mt-2 max-w-[20ch] text-sm leading-relaxed text-[#71717a]">
            A motion studio for the device.
          </p>
        </div>
        <ul className="space-y-2">
          <li><a href={macUrl} className={columnLink}>Download for Mac</a></li>
          <li><a href={iosUrl} className={columnLink}>Download for iPhone</a></li>
          <li><Link href="/#pricing" className={columnLink}>Pricing</Link></li>
        </ul>
        <ul className="space-y-2">
          <li><Link href="/guides" className={columnLink}>Guides</Link></li>
          <li><Link href="/blog" className={columnLink}>Blog</Link></li>
          <li><Link href="/privacy" className={columnLink}>Privacy</Link></li>
          <li><Link href="/terms-and-conditions" className={columnLink}>Terms</Link></li>
        </ul>
        <ul className="space-y-2">
          <li><a href="mailto:hello@protato.app" className={columnLink}>hello@protato.app</a></li>
          <li><a href="https://protato.featurebase.app" target="_blank" rel="noopener noreferrer" className={columnLink}>Suggest a feature</a></li>
        </ul>
      </div>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 border-t border-white/8 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#71717a]">© {new Date().getFullYear()} Protato</p>
        <div className="flex items-center gap-4 text-[#a1a1aa]">
          <a href="https://www.instagram.com/protato.app/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="https://www.threads.com/@protato.app" target="_blank" rel="noopener noreferrer" aria-label="Threads">
            <Threads className="h-4 w-4" />
          </a>
          <a href="https://x.com/protato.app" target="_blank" rel="noopener noreferrer" aria-label="X">
            <X className="h-4 w-4" />
          </a>
          <a href="https://discord.gg/VFfyFN34Gj" target="_blank" rel="noopener noreferrer" aria-label="Discord">
            <Discord className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
