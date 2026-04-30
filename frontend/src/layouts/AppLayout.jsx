import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "../components/shared/Sidebar";
import { Topbar } from "../components/shared/Topbar";

const pageMeta = {
  "/": { title: "Dashboard", subtitle: "A calm command center for your study life." },
  "/notes": { title: "Notes", subtitle: "Capture ideas, summarize content, and build flashcards." },
  "/tasks": { title: "Tasks", subtitle: "Prioritize work, sort deadlines, and stay in motion." },
  "/calendar": { title: "Calendar", subtitle: "See every class, milestone, and study session in one place." },
  "/finance": { title: "Finance", subtitle: "Track student spending and protect your monthly budget." },
  "/habits": { title: "Habits", subtitle: "Measure routines that support energy, focus, and consistency." },
  "/assistant": { title: "AI Assistant", subtitle: "Ask for study help, productivity coaching, and quick planning support." }
};

export const AppLayout = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const meta = pageMeta[location.pathname] || pageMeta["/"];

  return (
    <div className="min-h-screen md:grid md:grid-cols-[288px_1fr]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="min-w-0 p-4 md:p-6 xl:p-8">
        <Topbar title={meta.title} subtitle={meta.subtitle} onMenuClick={() => setSidebarOpen(true)} />
        <Outlet />
      </main>
    </div>
  );
};
