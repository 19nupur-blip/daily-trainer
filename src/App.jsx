import { useState } from "react";
import { ListChecks, LayoutDashboard } from "lucide-react";
import { C } from "./workoutData";
import Tracker from "./components/Tracker";
import Dashboard from "./components/Dashboard";

const TABS = [
  { key: "today", label: "Today", Icon: ListChecks },
  { key: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
];

export default function App() {
  const [tab, setTab] = useState("today");

  return (
    <div className="min-h-screen w-full flex flex-col" style={{ background: C.bg, fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>
      <div className="flex-1 overflow-y-auto pb-20">
        {tab === "today" ? <Tracker /> : <Dashboard />}
      </div>

      <nav
        className="fixed bottom-0 left-0 right-0 flex justify-center"
        style={{ background: C.card, borderTop: `1px solid ${C.border}`, paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="w-full max-w-md flex">
          {TABS.map(({ key, label, Icon }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                onClick={() => setTab(key)}
                className="flex-1 flex flex-col items-center gap-1 py-2.5"
                style={{ color: active ? C.main : C.muted }}
              >
                <Icon size={19} />
                <span className="text-[11px] font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
