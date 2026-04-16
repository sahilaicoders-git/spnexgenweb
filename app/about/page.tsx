import Link from "next/link"

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-blue-950 via-violet-950 to-black text-white px-6 py-16 flex items-center justify-center">
      <section className="max-w-2xl w-full rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5">
        <div className="mb-8 flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-3xl font-bold shadow-lg">
            S
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Sahil Dhanraj Petkar</h1>
            <p className="text-blue-200 font-medium">Software Engineer & AI Integrator</p>
          </div>
        </div>
        <p className="mb-6 text-lg text-white/80">
          I am a passionate software builder with 3 years of hands-on experience in developing modern, scalable applications. My expertise lies in integrating cutting-edge AI solutions into real-world products, delivering both innovation and reliability.
        </p>
        <ul className="mb-8 space-y-3 text-white/90">
          <li>• 3+ years of experience in software development</li>
          <li>• Specialized in AI integration and automation</li>
          <li>• Built SaaS, web, and desktop products</li>
          <li>• Focused on user experience and performance</li>
        </ul>
        <div className="flex gap-4">
          <Link href="/" className="rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-105">Home</Link>
          <Link href="/products" className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/10">View Products</Link>
        </div>
      </section>
    </main>
  )
}
