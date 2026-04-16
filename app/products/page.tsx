import Link from "next/link"
import { Beer, Calculator, ChevronLeft, ChevronRight } from "lucide-react"
import { FlowingBackground } from "@/components/flowing-background"

const products = [
  {
    title: "SPLiquor Pro",
    href: "/products/spliquor-pro",
    tagline: "Complete Liquor Inventory and Accounting Software",
    features: ["Inventory Tracking", "Sales and TP Entry", "Brand Reports"],
    icon: Beer,
    glow: "hover:shadow-[0_18px_60px_rgba(59,130,246,0.22)]",
  },
  {
    title: "SPGST Pro",
    href: "/products/spgst-pro",
    tagline: "Smart GST Filing and Client Management",
    features: ["GSTR-1 and 3B", "ITC Optimization", "Client Dashboard"],
    icon: Calculator,
    glow: "hover:shadow-[0_18px_60px_rgba(16,185,129,0.22)]",
  },
]

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-6 py-12 text-white md:px-10">
      <FlowingBackground />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-white/65">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span>{">"}</span>
            <span className="text-white/90">Products</span>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white">
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-500">
          <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-6xl">Our Products</h1>
          <p className="mt-3 max-w-2xl text-base text-white/75 md:text-lg">
            Powerful software solutions built to simplify business operations.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <Link
                key={product.title}
                href={product.href}
                className={`group animate-in fade-in slide-in-from-bottom-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 ${product.glow}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex rounded-lg border border-white/15 bg-white/5 p-2 text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-white/65">
                    View Details
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
                <h2 className="text-3xl font-semibold tracking-tight">{product.title}</h2>
                <p className="mt-2 text-sm text-white/75 md:text-base">{product.tagline}</p>
                <ul className="mt-5 space-y-2 text-sm text-white/85">
                  {product.features.map((feature) => (
                    <li key={feature} className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 inline-flex rounded-full border border-cyan-300/30 px-4 py-2 text-sm text-cyan-200 transition-colors group-hover:bg-cyan-300/10">
                  View Details
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}
