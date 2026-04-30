import { Outlet } from "react-router-dom";

export const AuthLayout = () => (
  <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
    <div className="hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">StudyPal</p>
        <h1 className="mt-5 max-w-lg text-5xl font-bold leading-tight">A startup-grade student productivity cockpit.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
          Organize coursework, capture notes, manage deadlines, track habits, watch spending, and ask AI for help without context-switching.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {["Tasks and deadlines", "Rich notes and AI tools", "Analytics and routines"].map((item) => (
          <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </div>
    <div className="flex items-center justify-center p-6 lg:p-10">
      <div className="w-full max-w-lg">
        <Outlet />
      </div>
    </div>
  </div>
);
