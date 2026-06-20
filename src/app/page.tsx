import { Footer } from "@/components/Footer"
import { ParticleTextEffect } from "@/components/ParticleTextEffect"

const PARTICLE_WORDS = ["HELLO", "I'M JOSHUA", "I BUILD", "I CREATE", "I'M MULTI-TALENTED"]

const links = [
  { label: "GitHub", href: "https://github.com/AVJoshua" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/0xjoshua" },
  { label: "Email", href: "mailto:akalihujoshua@gmail.com" },
]

const projects = [
  {
    title: "Satoshi's Wall",
    href: "https://test.inscribeforever.xyz/",
    description:
      "Satoshi's Wall is a permanent message board built directly on Bitcoin Layer 1. It lets users inscribe a single short message per wallet, which is permanently recorded on the Bitcoin blockchain—forever. Think of it as digital graffiti etched into Bitcoin's history. The site (currently at test.inscribeforever.xyz) is a simple, minimalist interface for leaving your mark on Satoshi's original chain.",
  },
]

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <ParticleTextEffect words={PARTICLE_WORDS} />

      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-6 md:px-12">
          <span className="text-sm font-medium tracking-widest text-white/70">JOSHUA</span>
          <nav className="pointer-events-auto flex gap-6 text-sm text-white/60">
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/50">Personal site</p>
          <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-white md:text-7xl">
            Joshua
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/60">
            Developer, builder, and creator. Crafting thoughtful software and digital experiences.
          </p>
          <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href="#work"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/40"
            >
              View work
            </a>
          </div>
        </section>

        <section id="about" className="px-6 py-20 md:px-12">
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-black/40 p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold text-white">About</h2>
            <p className="mt-4 leading-relaxed text-white/60">
              I build and craft beautiful performant web products at the intersection of design and engineering with React,
              TypeScript, and modern UI frameworks. 
              This site is a living
              portfolio. 
            </p>
          </div>
        </section>

        <section id="work" className="px-6 py-20 md:px-12">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-semibold text-white">Work</h2>
            <div className="pointer-events-auto mt-6 space-y-4">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/10 bg-black/40 p-6 backdrop-blur-sm transition-colors hover:border-white/20"
                >
                  <h3 className="font-medium text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">{project.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-20 md:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold text-white">Contact</h2>
            <p className="mt-4 text-white/60">Let&apos;s connect.</p>
            <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="text-sm text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}