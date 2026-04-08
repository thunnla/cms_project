
import Surface from "../../ui/Surface";
import ThemeToggle from "../../ui/ThemeToggle";

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-slate-950/85">
      <div className="mx-auto flex w-full max-w-400 items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 via-sky-500 to-blue-600 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25">
            M
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">
              Control Center
            </p>
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl dark:text-white">
              Movie Test Admin
            </h1>
          </div>
        </div>

        <Surface className="hidden min-w-0 flex-1 px-4 py-3 md:block">
          <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-cyan-700 dark:bg-white/5 dark:text-cyan-200">
              ◌
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-900 dark:text-white">Workspace overview</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                Quick access to dashboard, posts, and system status
              </p>
            </div>
          </div>
        </Surface>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 sm:flex dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]" />
            Online
          </div>
          <ThemeToggle />
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-3 py-2 dark:border-white/10 dark:bg-white/5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-slate-700 to-slate-900 text-sm font-semibold text-white">
              A
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-900 dark:text-white">Admin</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Management</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header