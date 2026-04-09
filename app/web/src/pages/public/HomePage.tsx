function HomePage() {
  return (
    <main className="relative overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-32 h-88 w-88 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-400/15" />
        <div className="absolute -right-40 top-56 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15" />
        <div className="absolute -bottom-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/10" />
      </div>

      <section id="home" className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/70 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm backdrop-blur dark:border-cyan-400/20 dark:bg-white/5 dark:text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Public experience
          </div>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
            A clean homepage built for clarity, motion, and theme-aware browsing.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
            This public landing page is designed to feel polished on first load, stay readable in both light and dark mode, and guide users toward the right content without visual noise.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/10 transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
            >
              Explore features
            </a>
            <a
              href="#blog"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 backdrop-blur transition-colors hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-200"
            >
              Read updates
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="text-3xl font-semibold text-slate-950 dark:text-white">24/7</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Always visible theme support</p>
            </div>
            <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="text-3xl font-semibold text-slate-950 dark:text-white">3</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Core public sections</p>
            </div>
            <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="text-3xl font-semibold text-slate-950 dark:text-white">Fast</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Lightweight visual structure</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-4xl bg-linear-to-br from-cyan-500/20 via-transparent to-sky-500/20 blur-2xl" />
          <div className="relative rounded-4xl border border-slate-200/80 bg-white/85 p-5 shadow-2xl shadow-slate-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
            <div className="flex items-center justify-between rounded-3xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700/70 dark:text-cyan-200/70">
                  Live preview
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                  Theme-aware interface
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25">
                M
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Navigation focus</p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  A homepage layout that keeps the eye moving from hero to supporting details without clutter.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Visual balance</p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Soft gradients, strong contrast, and rounded surfaces keep the page modern in both themes.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-3xl border border-slate-200/80 bg-slate-950 px-4 py-4 text-white shadow-inner dark:border-white/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Status</p>
                  <p className="mt-1 text-sm font-medium">Ready for public browsing</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                  Theme on
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-slate-300">
                <span className="rounded-2xl bg-white/5 px-3 py-2 text-center">Landing</span>
                <span className="rounded-2xl bg-white/5 px-3 py-2 text-center">Blog</span>
                <span className="rounded-2xl bg-white/5 px-3 py-2 text-center">Login</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">01</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">Clear hierarchy</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Strong headings, concise copy, and defined call-to-action areas help users understand the page instantly.
            </p>
          </article>

          <article className="rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">02</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">Theme consistency</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              The page inherits the existing dark mode system, so the visual language stays coherent across the app.
            </p>
          </article>

          <article className="rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">03</p>
            <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">Mobile-first flow</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              The structure stacks naturally on smaller screens and expands into a more editorial layout on desktop.
            </p>
          </article>
        </div>
      </section>

      <section id="blog" className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="rounded-4xl border border-slate-200/80 bg-linear-to-br from-white/90 via-white/80 to-cyan-50/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:from-white/5 dark:via-white/5 dark:to-cyan-400/10 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700/70 dark:text-cyan-200/70">
                Blog preview
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white sm:text-3xl">
                A homepage that can introduce content, direct traffic, and stay visually calm.
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Use this area as a landing point for featured stories, announcements, or product updates. The layout is intentionally neutral so it can support different public page types without feeling generic.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Featured content
              </span>
              <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Updates
              </span>
              <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Announcements
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/85 p-5 dark:border-white/10 dark:bg-slate-950/50">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">What users get</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <li>• A readable hero with a strong value statement.</li>
                <li>• Visual cards that keep content scannable.</li>
                <li>• A theme switch that remains available in the public shell.</li>
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200/80 bg-slate-950 p-5 text-white shadow-lg shadow-slate-950/10 dark:border-white/10">
              <p className="text-sm font-semibold text-white">Design intent</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                The page uses subtle gradients, soft borders, and spacing discipline to feel premium without becoming busy or heavy.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-white/90">
                <span className="rounded-full bg-white/10 px-3 py-2">Structured</span>
                <span className="rounded-full bg-white/10 px-3 py-2">Theme safe</span>
                <span className="rounded-full bg-white/10 px-3 py-2">Responsive</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage