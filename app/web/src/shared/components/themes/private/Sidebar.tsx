import Button from "../../ui/Button"

function Sidebar() {
  const sections = [
    {
      title: "Overview",
      items: ["Dashboard", "Analytics", "Reports"],
    },
    {
      title: "Content",
      items: ["Posts", "Users", "Moderation"],
    },
    {
      title: "Settings",
      items: ["Profile", "Security", "Preferences"],
    },
  ]

  return (
    <aside className="w-full lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)] lg:w-80 lg:self-start">
      <div className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-2xl shadow-slate-200/40 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-white/6 dark:shadow-slate-950/25 sm:p-5">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-amber-300 via-orange-400 to-rose-500 text-lg font-semibold text-slate-950">
              M
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Movie Team</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Production workspace</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-2xl bg-white px-2 py-3 text-slate-900 dark:bg-white/5 dark:text-white">
              <p className="font-semibold">24</p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">Tasks</p>
            </div>
            <div className="rounded-2xl bg-white px-2 py-3 text-slate-900 dark:bg-white/5 dark:text-white">
              <p className="font-semibold">08</p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">Teams</p>
            </div>
            <div className="rounded-2xl bg-white px-2 py-3 text-slate-900 dark:bg-white/5 dark:text-white">
              <p className="font-semibold">99%</p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">Up</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-4 overflow-auto pr-1">
          {sections.map((section) => (
            <section key={section.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                {section.title}
              </p>
              <div className="space-y-2">
                {section.items.map((item, index) => (
                  <Button
                    key={item}
                    onClick={() => {}}
                    title={item}
                    type="button"
                    variant="nav"
                    className={`group justify-between ${
                      index === 0 && section.title === "Overview"
                        ? "border-cyan-300 bg-cyan-50 text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-white"
                        : ""
                    }`}
                  >
                    <span className="font-medium">{item}</span>
                    <span className="text-xs text-slate-400 transition group-hover:text-slate-500 dark:text-slate-500 dark:group-hover:text-slate-300">
                      01
                    </span>
                  </Button>
                ))}
              </div>
            </section>
          ))}
        </nav>

        <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-50">
          <p className="font-semibold text-cyan-950 dark:text-white">System health</p>
          <p className="mt-1 text-cyan-800/80 dark:text-cyan-100/80">
            All services are operating normally with no pending alerts.
          </p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar