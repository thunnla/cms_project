function PublicFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 bg-white/80 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-slate-950/75">
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-400/15" />
      <div className="absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">
            Public experience
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Giao diện public được thiết kế nhẹ, rõ ràng và đồng bộ với theme sáng/tối để người dùng cảm nhận nhất quán trên mọi trang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            Responsive layout
          </span>
          <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            Theme aware
          </span>
          <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            Clean public branding
          </span>
        </div>
      </div>
    </footer>
  )
}

export default PublicFooter