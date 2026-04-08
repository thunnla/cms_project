import { type ReactNode } from "react";

type SurfaceProps = {
  children: ReactNode;
  className?: string;
};

function Surface({ children, className = "" }: SurfaceProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white/85 text-slate-900 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:shadow-[0_24px_80px_rgba(2,6,23,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}

export default Surface;