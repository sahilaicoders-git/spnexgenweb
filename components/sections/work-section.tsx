"use client"

import Link from "next/link"
import { useReveal } from "@/hooks/use-reveal"
import { MagneticButton } from "@/components/magnetic-button"
import { Beer, Calculator, ChevronRight } from "lucide-react"

export function WorkSection() {
  const { ref, isVisible } = useReveal(0.3)

  return (
    <section
      ref={ref}
      className="relative flex h-screen w-screen shrink-0 snap-start items-center overflow-hidden px-6 pt-20 md:px-12 md:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_12%,rgba(43,120,255,0.25),transparent_40%),radial-gradient(circle_at_88%_15%,rgba(16,185,129,0.22),transparent_45%),radial-gradient(circle_at_70%_88%,rgba(124,58,237,0.2),transparent_40%)]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className={`mb-8 transition-all duration-700 md:mb-10 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <h2 className="font-sans text-5xl font-semibold tracking-tight text-foreground md:text-6xl">Our Products</h2>
          <p className="mt-3 max-w-2xl text-base text-foreground/75 md:text-lg">
            Powerful software solutions built to simplify business operations.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <ProductCard
            href="/products/spliquor-pro"
            title="SPLiquor Pro"
            tagline="Complete Liquor Inventory and Accounting Software"
            features={["Inventory Tracking", "Sales and TP Entry", "Brand Reports"]}
            icon={<Beer className="h-5 w-5" />}
            glowClass="group-hover:shadow-[0_14px_60px_rgba(59,130,246,0.30)]"
            isVisible={isVisible}
          />

          <ProductCard
            href="/products/spgst-pro"
            title="SPGST Pro"
            tagline="Smart GST Filing and Client Management"
            features={["GSTR-1 and 3B", "ITC Optimization", "Client Dashboard"]}
            icon={<Calculator className="h-5 w-5" />}
            glowClass="group-hover:shadow-[0_14px_60px_rgba(16,185,129,0.28)]"
            isVisible={isVisible}
          />
        </div>
      </div>
    </section>
  )
}

function ProductCard({
  href,
  title,
  tagline,
  features,
  icon,
  glowClass,
  isVisible,
}: {
  href: string
  title: string
  tagline: string
  features: string[]
  icon: React.ReactNode
  glowClass: string
  isVisible: boolean
}) {
  return (
    <Link
      href={href}
      className={`group rounded-3xl border border-foreground/10 bg-background/35 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-blue-300/35 ${glowClass} ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="inline-flex rounded-xl border border-foreground/15 bg-foreground/5 p-2 text-foreground">{icon}</div>
        <span className="inline-flex items-center gap-1 text-xs text-foreground/60">
          View Details
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="text-3xl font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-foreground/75 md:text-base">{tagline}</p>

      <ul className="mt-5 space-y-2 text-sm text-foreground/80">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-emerald-300" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <MagneticButton variant="secondary" className="w-full">
          View Details
        </MagneticButton>
      </div>
    </Link>
  )
}
