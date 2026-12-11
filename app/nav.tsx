'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { DialogTitle } from '@radix-ui/react-dialog'
import { iosAppId, macAppId } from './config'

const macUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${macAppId}`
const iosUrl = `https://apps.apple.com/app/protato-3d-mockup-generator/id${iosAppId}`

const linkClass =
  'text-sm text-[#a1a1aa] transition-colors hover:text-[#f4f4f5]'

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/8 bg-[#08090a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.avif"
            alt=""
            width={22}
            height={22}
            className="rounded-[4px]"
          />
          <span className="text-sm font-medium text-[#f4f4f5]">Protato</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <Link href="/#features" className={linkClass}>Features</Link>
          <Link href="/guides" className={linkClass}>Guides</Link>
          <Link href="/blog" className={linkClass}>Blog</Link>
          <Link href="/#pricing" className={linkClass}>Pricing</Link>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={iosUrl} className={linkClass}>
            Download for iPhone
          </a>
          <a
            href={macUrl}
            className="rounded-full bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#08090a]"
          >
            Download for Mac
          </a>
        </div>

        <div className="md:hidden">
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="rounded-t-2xl border-white/8 bg-[#08090a] px-6 pb-10">
              <DialogTitle className="sr-only">Menu</DialogTitle>
              <nav className="mt-6 flex flex-col items-start gap-5" aria-label="Primary">
                <Link href="/guides" className="text-base text-[#f4f4f5]">Guides</Link>
                <Link href="/blog" className="text-base text-[#f4f4f5]">Blog</Link>
                <Link href="/#pricing" className="text-base text-[#f4f4f5]">Pricing</Link>
                <a href={iosUrl} className="text-base text-[#a1a1aa]">
                  Download for iPhone
                </a>
                <a
                  href={macUrl}
                  className="rounded-full bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#08090a]"
                >
                  Download for Mac
                </a>
              </nav>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  )
}
