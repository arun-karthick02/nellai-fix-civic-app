import Link from "next/link"
import { PlusCircle, Map } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-primary px-6 py-12 md:px-12 md:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h1 className="text-balance text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl lg:text-5xl">
          Make Tirunelveli Better, Together
        </h1>
        <p className="mt-4 text-pretty text-base text-primary-foreground/80 md:text-lg">
          Report civic issues like garbage, potholes, and broken streetlights.
          Track progress and help your community thrive.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/report"
            className="inline-flex items-center gap-2 rounded-lg bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-secondary"
          >
            <PlusCircle className="h-4 w-4" />
            Report an Issue
          </Link>
          <Link
            href="/map"
            className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/25 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <Map className="h-4 w-4" />
            View Map
          </Link>
        </div>
      </div>
    </section>
  )
}
