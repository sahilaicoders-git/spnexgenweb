import {
  Download,
  Laptop2,
  Monitor,
} from "lucide-react"
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/sahilaicoders-git/spnexgen-gstpro/releases/download/v2.0.5/SPGST.Pro-Setup-2.0.5.exe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_35px_rgba(59,130,246,0.35)] transition-transform hover:scale-[1.02]"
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
              href="/products/spgst-pro#cta"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
            >
              Book Demo
            </Link>
          </div>
import Link from "next/link"
import { FlowingBackground } from "@/components/flowing-background"
import {
  ArrowLeft,
  BarChart3,
  Briefcase,
  Calculator,
  ExternalLink,
  FileSpreadsheet,
  FileUp,
  FolderKanban,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

const features = [
  {
    title: "GSTR-1 Filing",
    description: "Easy invoice-wise upload and export.",
    icon: FileUp,
  },
  {
    title: "GSTR-3B Automation",
    description: "Smart ITC utilization and liability calculation.",
    icon: Calculator,
  },
  {
    title: "Client Management",
    description: "Manage multiple clients in one dashboard.",
    icon: Briefcase,
  },
  {
    title: "ITC Setoff Optimization",
    description: "Reduce tax liability with intelligent logic.",
    icon: Sparkles,
  },
  {
    title: "Reports and Insights",
    description: "Detailed GST reports and summaries.",
    icon: BarChart3,
  },
  {
    title: "Portal Integration",
    description: "Quick access to GST portal login.",
    icon: ExternalLink,
  },
  {
    title: "Data Import and Export",
    description: "Excel-based workflows for day-to-day compliance.",
    icon: FileSpreadsheet,
  },
]

const reasons = [
  "Built for Indian tax professionals",
  "Saves hours of manual work",
  "Accurate compliance",
  "Designed for real-world CA workflows",
]

export default function SpgstProductPage() {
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
            <span className="text-white">SPGST Pro</span>
          </div>

          <Link href="/products" className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Products
          </Link>
        </div>

        <section className="animate-in fade-in slide-in-from-bottom-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_14px_55px_rgba(59,130,246,0.16)] backdrop-blur-xl md:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-300/10 px-3 py-1 text-xs font-medium text-blue-200">
            Trusted GST Workflow Suite
          </div>
          <h1 className="mt-4 text-balance text-5xl font-semibold tracking-tight md:text-6xl">
            Simplify GST. Maximize Efficiency.
          </h1>
          <p className="mt-4 max-w-3xl text-base text-white/75 md:text-lg">
            All-in-one GST software for filing, tracking, and managing clients effortlessly.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/sahilaicoders-git/spnexgen-gstpro/releases/download/v2.0.5/SPGST.Pro-Setup-2.0.5.exe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_35px_rgba(59,130,246,0.35)] transition-transform hover:scale-[1.02]"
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
              href="/products/spgst-pro#cta"
              className="rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition-transform hover:scale-[1.02]"
            >
              Start Now
            </Link>
            <Link
              href="/products/spgst-pro#cta"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
            >
              Request Demo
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

        <section className="mt-8 grid gap-4 md:grid-cols-[1fr_1.25fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight">Why SPGST Pro</h2>
            <ul className="mt-5 space-y-3">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/85 md:text-base">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-8">
            <h2 className="text-3xl font-semibold tracking-tight">Visuals</h2>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-2 text-xs text-white/60">GST Dashboard</p>
                <div className="grid grid-cols-3 gap-2">
                  {["Pending", "Filed", "Alerts"].map((item, idx) => (
                    <div key={item} className="rounded-lg bg-white/[0.04] p-3 text-center">
                      <p className="text-xs text-white/60">{item}</p>
                      <p className="mt-1 text-lg font-semibold text-white">{idx === 0 ? "18" : idx === 1 ? "42" : "05"}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-2 text-xs text-white/60">Return Filing Interface</p>
                <div className="space-y-2">
                  {["GSTR-1 April 2026", "GSTR-3B April 2026", "ITC Recon Run"].map((row) => (
                    <div key={row} className="rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-white/80">
                      {row}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="mb-2 text-xs text-white/60">Client List Panel</p>
                <div className="space-y-2">
                  {["ABC Traders", "Milan Foods", "Nova Exports"].map((client) => (
                    <div key={client} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 text-sm">
                      <span className="text-white/80">{client}</span>
                      <FolderKanban className="h-4 w-4 text-cyan-200" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="cta" className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-r from-violet-500/30 via-blue-500/30 to-cyan-400/30 p-6 text-white backdrop-blur-xl md:p-8">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Make GST Filing Effortless</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/products/spgst-pro" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-100">
              Get Started
            </Link>
            <Link href="/products/spgst-pro" className="rounded-full border border-white/70 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/15">
              Book Demo
            </Link>
          </div>
          <p className="mt-5 text-sm text-white/90 md:text-base">
            Powered by SPNexGen - Software Built for Professionals
          </p>
        </section>
      </div>

      <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
        <div className="rounded-2xl border border-white/15 bg-slate-950/90 p-3 shadow-[0_10px_35px_rgba(2,6,23,0.45)] backdrop-blur">
          <Link href="/products/spgst-pro#cta" className="block rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-3 text-center text-sm font-medium text-white">
            Get Started
          </Link>
        </div>
      </div>
    </main>
  )
}
