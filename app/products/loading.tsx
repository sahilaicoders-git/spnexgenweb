export default function ProductsLoading() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 md:px-10">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="h-5 w-40 rounded bg-white/10" />
        <div className="mt-6 h-12 w-72 rounded bg-white/15" />
        <div className="mt-3 h-5 w-[28rem] max-w-full rounded bg-white/10" />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="h-10 w-10 rounded-lg bg-white/10" />
            <div className="mt-5 h-8 w-40 rounded bg-white/10" />
            <div className="mt-3 h-4 w-full rounded bg-white/10" />
            <div className="mt-2 h-4 w-11/12 rounded bg-white/10" />
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="h-10 w-10 rounded-lg bg-white/10" />
            <div className="mt-5 h-8 w-40 rounded bg-white/10" />
            <div className="mt-3 h-4 w-full rounded bg-white/10" />
            <div className="mt-2 h-4 w-11/12 rounded bg-white/10" />
          </div>
        </div>
      </div>
    </main>
  )
}
