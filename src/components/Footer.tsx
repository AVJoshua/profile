"use client"

import { FooterBackgroundGradient, TextHoverEffect } from "@/components/TextHoverEffect"

export function Footer() {
  return (
    <footer className="pointer-events-auto relative w-full overflow-hidden py-16">
      <FooterBackgroundGradient />
      <div className="relative z-10 mx-auto h-28 w-full max-w-4xl px-6 md:h-32">
        <TextHoverEffect text="JOSHUA" />
      </div>
    </footer>
  )
}