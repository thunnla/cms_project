function Footer() {
  return (
    <footer className="mt-6 border-t border-slate-200 bg-white/85 transition-colors duration-300 dark:border-white/10 dark:bg-slate-950/85">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">Movie Test Admin</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Built for internal operations and content management.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            v1.0.0
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            Secure session
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            Last sync 2 min ago
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer