export default function SpliquorLoading() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 md:px-10">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="h-5 w-56 rounded bg-white/10" />
        <div className="mt-6 h-14 w-[32rem] max-w-full rounded bg-white/15" />
        <div className="mt-4 h-5 w-[30rem] max-w-full rounded bg-white/10" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="h-44 rounded-2xl bg-white/[0.05]" />
          <div className="h-44 rounded-2xl bg-white/[0.05]" />
          <div className="h-44 rounded-2xl bg-white/[0.05]" />
        </div>
      </div>
    </main>
  )
}
