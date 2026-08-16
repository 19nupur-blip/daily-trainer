import { useEffect, useRef, useState } from "react";
import { Flame, Wind, Dumbbell, Activity, TrendingUp, Download, Upload } from "lucide-react";
import { C, displayFont, monoFont, DAYS, DAY_SHORT } from "../workoutData";
import { getItem } from "../storage";
import { buildExportBlob, downloadExport, importFromFile } from "../dataTransfer";

function dateKey(d) {
  return d.toISOString().slice(0, 10);
}

const SECTION_META = [
  { key: "warmup", label: "Warm-up", color: C.warmup, Icon: Wind },
  { key: "main", label: "Main workout", color: C.main, Icon: Dumbbell },
  { key: "dumbbell", label: "Dumbbell add-on", color: C.dumbbell, Icon: Flame },
  { key: "mobility", label: "Mobility", color: C.mobility, Icon: Activity },
];

function StatTile({ label, value, sub }) {
  return (
    <div className="rounded-lg p-3 flex-1" style={{ background: C.card, border: `1px solid ${C.border}` }}>
      <div className="text-[10px] uppercase tracking-wide" style={{ color: C.muted, letterSpacing: "0.06em" }}>{label}</div>
      <div className="text-2xl font-semibold mt-1" style={{ color: C.text }}>{value}</div>
      {sub && <div className="text-[11px] mt-0.5" style={{ color: C.faint }}>{sub}</div>}
    </div>
  );
}

function WeeklyBarChart({ days }) {
  const [active, setActive] = useState(null);
  const barW = 22;
  const gap = 14;
  const chartH = 120;
  const width = days.length * (barW + gap) - gap;

  return (
    <div className="rounded-lg p-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-bold tracking-wider uppercase" style={{ color: C.text, letterSpacing: "0.08em" }}>
          Last 7 days
        </div>
        <div className="text-[10px]" style={{ color: C.muted }}>tap a bar for details</div>
      </div>

      <svg viewBox={`0 0 ${width} ${chartH + 34}`} width="100%" height={chartH + 34} role="img" aria-label="Completion percentage for the last 7 days">
        {/* baseline */}
        <line x1={0} y1={chartH} x2={width} y2={chartH} stroke={C.border} strokeWidth={1} />
        {days.map((d, i) => {
          const x = i * (barW + gap);
          const pct = d.total > 0 ? Math.round((d.completed / d.total) * 100) : 0;
          const h = Math.max(pct > 0 ? 3 : 0, (pct / 100) * chartH);
          const y = chartH - h;
          const isSel = active === i;
          const barColor = d.hasLog ? (d.dayKey === "rest" ? C.rest : C.main) : C.border;
          return (
            <g key={d.key} onClick={() => setActive(isSel ? null : i)} style={{ cursor: "pointer" }}>
              <rect x={x} y={0} width={barW} height={chartH} fill="transparent" />
              {pct > 0 && (
                <rect x={x} y={y} width={barW} height={h} rx={4} fill={barColor} opacity={isSel ? 1 : 0.85} />
              )}
              {pct === 0 && (
                <rect x={x} y={chartH - 3} width={barW} height={3} rx={1.5} fill={C.border} />
              )}
              {isSel && (
                <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="10" fontFamily={monoFont} fill={C.text}>
                  {pct}%
                </text>
              )}
              <text x={x + barW / 2} y={chartH + 16} textAnchor="middle" fontSize="10" fill={d.isToday ? C.text : C.faint}>
                {d.letter}
              </text>
              <text x={x + barW / 2} y={chartH + 29} textAnchor="middle" fontSize="9" fontFamily={monoFont} fill={C.faint}>
                {DAY_SHORT[d.dayKey] || "—"}
              </text>
            </g>
          );
        })}
      </svg>

      {active !== null && (
        <div className="mt-2 text-xs rounded-md p-2" style={{ background: C.cardAlt, border: `1px solid ${C.border}`, color: C.muted }}>
          {days[active].hasLog ? (
            <>
              <span style={{ color: C.text, fontWeight: 600 }}>{DAYS[days[active].dayKey]?.title || days[active].dayKey}</span>
              {" — "}{days[active].completed}/{days[active].total} exercises completed
              {days[active].manuallyCompleted && (
                <span style={{ color: C.mobility }}> · marked complete</span>
              )}
            </>
          ) : (
            "No workout logged this day"
          )}
        </div>
      )}
    </div>
  );
}

function SectionBalanceChart({ totals }) {
  const max = Math.max(1, ...SECTION_META.map((s) => totals[s.key] || 0));
  return (
    <div className="rounded-lg p-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
      <div className="text-xs font-bold tracking-wider uppercase mb-3" style={{ color: C.text, letterSpacing: "0.08em" }}>
        Sets logged by section (7 days)
      </div>
      <div className="flex flex-col gap-2.5">
        {SECTION_META.map(({ key, label, color, Icon }) => {
          const val = totals[key] || 0;
          const pct = Math.max(val > 0 ? 6 : 0, (val / max) * 100);
          return (
            <div key={key} className="flex items-center gap-2">
              <Icon size={13} style={{ color, flexShrink: 0 }} />
              <div className="text-[11px] w-24 shrink-0" style={{ color: C.muted }}>{label}</div>
              <div className="flex-1 h-4 rounded relative" style={{ background: "#101316" }}>
                <div className="h-full rounded" style={{ width: `${pct}%`, background: color, opacity: 0.85 }} />
              </div>
              <div className="text-[11px] w-7 text-right shrink-0" style={{ color: C.text, fontFamily: monoFont }}>{val}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SyncCard({ onImported }) {
  const fileInputRef = useRef(null);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleExport = async () => {
    setBusy(true);
    try {
      const blob = await buildExportBlob();
      downloadExport(blob);
      setStatus({ ok: true, text: "Exported. Send that file to your other device (AirDrop, email, etc.)." });
    } catch {
      setStatus({ ok: false, text: "Couldn't export — try again." });
    } finally {
      setBusy(false);
    }
  };

  const handleFileChosen = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const count = await importFromFile(file);
      setStatus({ ok: true, text: `Imported ${count} record${count === 1 ? "" : "s"}. Dashboard updated.` });
      onImported && onImported();
    } catch (err) {
      setStatus({ ok: false, text: err.message || "That file doesn't look like a Daily Trainer export." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-lg p-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
      <div className="text-xs font-bold tracking-wider uppercase mb-1" style={{ color: C.text, letterSpacing: "0.08em" }}>
        Sync across devices
      </div>
      <div className="text-[11px] mb-3" style={{ color: C.muted }}>
        Progress is saved on this device only. Export a file here, then import it on your other device to bring the dashboard up to date.
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleExport}
          disabled={busy}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs px-3 py-2 rounded-md font-medium"
          style={{ background: C.main, color: "#14171A", opacity: busy ? 0.6 : 1 }}
        >
          <Download size={13} /> Export
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={busy}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs px-3 py-2 rounded-md font-medium"
          style={{ background: C.cardAlt, color: C.text, border: `1px solid ${C.border}`, opacity: busy ? 0.6 : 1 }}
        >
          <Upload size={13} /> Import
        </button>
        <input ref={fileInputRef} type="file" accept="application/json" onChange={handleFileChosen} className="hidden" />
      </div>
      {status && (
        <div className="mt-2 text-[11px]" style={{ color: status.ok ? C.mobility : C.danger }}>
          {status.text}
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [days, setDays] = useState(null);
  const [streak, setStreak] = useState(0);

  const loadData = async () => {
    const today = new Date();
    const list = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - i);
      const key = dateKey(dt);
      const log = await getItem(`daylog:${key}`);
      list.push({
        key,
        letter: dt.toLocaleDateString(undefined, { weekday: "narrow" }),
        isToday: i === 0,
        hasLog: !!log,
        dayKey: log?.day,
        completed: log?.completed || 0,
        total: log?.total || 0,
        manuallyCompleted: !!log?.manuallyCompleted,
        setsBySection: log?.setsBySection || { warmup: 0, main: 0, dumbbell: 0, mobility: 0 },
      });
    }
    setDays(list);

    // current streak: walk backward from today
    let s = 0;
    for (let i = 0; i < 60; i++) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - i);
      const log = await getItem(`daylog:${dateKey(dt)}`);
      if (log && (log.completed > 0 || log.manuallyCompleted)) s += 1;
      else break;
    }
    setStreak(s);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!days) {
    return <div className="text-xs text-center py-10" style={{ color: C.muted }}>Loading…</div>;
  }

  const withLogs = days.filter((d) => d.hasLog);
  const sumCompleted = withLogs.reduce((a, d) => a + d.completed, 0);
  const sumTotal = withLogs.reduce((a, d) => a + d.total, 0);
  const weeklyPct = sumTotal > 0 ? Math.round((sumCompleted / sumTotal) * 100) : 0;
  const daysTrained = days.filter((d) => d.completed > 0 || d.manuallyCompleted).length;

  const sectionTotals = { warmup: 0, main: 0, dumbbell: 0, mobility: 0 };
  for (const d of days) {
    for (const k of Object.keys(sectionTotals)) sectionTotals[k] += d.setsBySection[k] || 0;
  }
  const totalSets = Object.values(sectionTotals).reduce((a, b) => a + b, 0);

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-5 pb-6">
      <div className="mb-4">
        <div className="text-xl font-bold tracking-tight flex items-center gap-2" style={{ fontFamily: displayFont, color: C.text, letterSpacing: "0.02em" }}>
          <TrendingUp size={18} style={{ color: C.main }} />
          WEEKLY DASHBOARD
        </div>
        <div className="text-xs" style={{ color: C.muted }}>Last 7 days, ending today</div>
      </div>

      <div className="flex gap-2 mb-4">
        <StatTile label="Current streak" value={`${streak}`} sub={streak === 1 ? "day" : "days"} />
        <StatTile label="Days trained" value={`${daysTrained}/7`} sub="this week" />
        <StatTile label="Completion" value={`${weeklyPct}%`} sub={`${sumCompleted}/${sumTotal} ex.`} />
      </div>

      <div className="mb-4">
        <WeeklyBarChart days={days} />
      </div>

      <div className="mb-4">
        <SectionBalanceChart totals={sectionTotals} />
      </div>

      <div className="text-[11px] text-center mb-4" style={{ color: C.faint }}>
        {totalSets} total sets logged in the last 7 days.
      </div>

      <SyncCard onImported={loadData} />
    </div>
  );
}
