import ThemeToggle from '../../ui/ThemeToggle'

function PublicHeader() {
  return (
    <header className="relative overflow-hidden border-b border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-slate-950/75">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/60 to-transparent" />
      <div className="absolute -left-24 top-0 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-400/15" />
      <div className="absolute -right-24 top-8 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500 via-sky-500 to-blue-600 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25">
            M
          </div>
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">
              Public space
            </p>
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl dark:text-white">
              Movie Test
            </h1>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <a
            href="#home"
            className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 font-medium transition-colors hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/40 dark:hover:text-cyan-200"
          >
            Home
          </a>
          <a
            href="#features"
            className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 font-medium transition-colors hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/40 dark:hover:text-cyan-200"
          >
            Features
          </a>
          <a
            href="#blog"
            className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 font-medium transition-colors hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/40 dark:hover:text-cyan-200"
          >
            Blog
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]" />
            Open access
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export default PublicHeader