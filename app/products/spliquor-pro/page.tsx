import Link from "next/link"
import { FlowingBackground } from "@/components/flowing-background"
import {
  ArrowLeft,
  BarChart3,
  Beer,
  Building2,
  FileSpreadsheet,
  FileText,
  LayoutDashboard,
  Package,
  ReceiptText,
  ShieldCheck,
  Download,
  Laptop2,
  Monitor,
} from "lucide-react"

const features = [
  {
    title: "Inventory Management",
    description: "Track stock in real time at case and bottle level.",
    icon: Package,
  },
  {
    title: "TP Entry System",
    description: "Easy purchase entry with automatic stock updates.",
    icon: FileText,
  },
  {
    title: "Sales Management",
    description: "Fast billing with date-wise tracking.",
    icon: ReceiptText,
  },
  {
    title: "Brand-wise Reports",
    description: "Opening, sales, and closing stock insights.",
    icon: BarChart3,
  },
  {
    title: "Excel Import and Export",
    description: "Seamless data handling for shop teams.",
    icon: FileSpreadsheet,
  },
  {
    title: "Multi-Bar Support",
    description: "Manage multiple bars in separate workspaces.",
    icon: Building2,
  },
  {
    title: "Smart Dashboard",
    description: "Visual analytics with quick operational insights.",
    icon: LayoutDashboard,
  },
]

const benefits = [
  "Built for Indian liquor business",
  "Saves time and reduces human error",
  "Powerful yet easy to use",
  "Works offline as a desktop app",
  "Designed for accountants and shop owners",
]

export default function SpliquorProductPage() {
  return (
    <main className="relative min-h-screen scroll-smooth overflow-hidden bg-background px-6 pb-28 pt-10 text-white md:px-10 md:pb-16">
      <FlowingBackground />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-white/60">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>{">"}</span>
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            <span>{">"}</span>
            <span className="text-white">SPLiquor Pro</span>
          </div>

          <Link href="/products" className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>

        <section className="animate-in fade-in slide-in-from-bottom-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_14px_55px_rgba(59,130,246,0.16)] backdrop-blur-xl md:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-300/10 px-3 py-1 text-xs font-medium text-blue-200">
            <Beer className="h-3.5 w-3.5" />
            Premium Liquor Operations Software
          </div>
          <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight md:text-6xl">
            Take Full Control of Your Liquor Business
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/75 md:text-lg">
            Smart Inventory. Accurate Accounting. Effortless Growth.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white/70 shadow-[0_10px_35px_rgba(59,130,246,0.15)] opacity-60 cursor-not-allowed"
              title="Coming soon for Windows"
              tabIndex={-1}
            >
              <Monitor className="h-4 w-4" />
              Download for Windows
              <Download className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 opacity-60 cursor-not-allowed"
              title="Coming soon for Mac"
              tabIndex={-1}
            >
              <Laptop2 className="h-4 w-4" />
              Download for Mac
              <Download className="h-4 w-4" />
            </a>
            <Link
              href="/products/spliquor-pro#cta"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
            >
              Book Demo
            </Link>
          </div>
        </section>

        <section className="mt-8 animate-in fade-in slide-in-from-bottom-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl duration-500 md:p-8">
          <h2 className="text-3xl font-semibold tracking-tight">Core Features</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_12px_35px_rgba(34,211,238,0.18)]"
                >
                  <span className="inline-flex rounded-lg border border-white/15 bg-white/5 p-2 text-cyan-200 transition-colors group-hover:text-violet-200">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{feature.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight">Why SPLiquor Pro</h2>
            <ul className="mt-5 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/85 md:text-base">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight">Visuals</h2>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-2 text-xs text-white/60">Inventory Table</p>
                <div className="space-y-2">
                  {["Royal Stag", "Blenders Pride", "Magic Moments"].map((item, i) => (
                    <div key={item} className="grid grid-cols-[1fr_auto] rounded-lg bg-white/[0.04] px-3 py-2 text-sm">
                      <span className="text-white/80">{item}</span>
                      <span className="text-cyan-200">{50 - i * 8} units</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-2 text-xs text-white/60">Sales Entry Page</p>
                <div className="grid gap-2 text-sm">
                  {[
                    "Bill No: 14872",
                    "Brand: Absolut Vodka",
                    "Qty: 4 bottles",
                    "Amount: Rs 8,420",
                  ].map((line) => (
                    <div key={line} className="rounded-lg bg-white/[0.04] px-3 py-2 text-white/80">
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-2 text-xs text-white/60">Reports Dashboard</p>
                <div className="grid grid-cols-4 gap-2">
                  {[45, 70, 58, 80].map((height, idx) => (
                    <div key={height} className="rounded-md bg-white/[0.04] p-2">
                      <div className="h-16 w-full rounded bg-gradient-to-t from-blue-500/35 to-violet-400/45" style={{ clipPath: `inset(${100 - height}% 0 0 0)` }} />
                      <p className="mt-1 text-center text-[10px] text-white/60">D{idx + 1}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="cta" className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-r from-violet-500/30 via-blue-500/30 to-cyan-400/30 p-6 backdrop-blur-xl md:p-8">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Start Managing Your Liquor Business Like a Pro</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/products/spliquor-pro" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100">
              Download Now
            </Link>
            <Link href="/products/spliquor-pro" className="rounded-full border border-white/70 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/15">
              Request Demo
            </Link>
          </div>
          <p className="mt-5 text-sm text-white/85 md:text-base">
            Built by SPNexGen - Trusted Software Solutions for Professionals
          </p>
        </section>
      </div>

      <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
        <div className="rounded-2xl border border-white/15 bg-slate-950/90 p-3 shadow-[0_10px_35px_rgba(2,6,23,0.45)] backdrop-blur">
          <Link href="/products/spliquor-pro#cta" className="block rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-3 text-center text-sm font-medium text-white">
            Get Started
          </Link>
        </div>
      </div>
    </main>
  )
}
