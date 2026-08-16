import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Check, Sunrise, Flame, AlertTriangle } from "lucide-react";
import { C, displayFont, monoFont, DAYS, DAY_ORDER, DAY_SHORT, WARMUP, allExercisesFor, totalExercisesFor, sectionOf } from "../workoutData";
import { getItem, setItem } from "../storage";
import { Section } from "./shared";

const USER_NAME = "NUPUR";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function GreetingBanner({ todayComplete, missedDays }) {
  let tone = { Icon: Sunrise, color: C.main, subtitle: "We can do it today." };
  if (todayComplete) {
    tone = { Icon: Flame, color: C.mobility, subtitle: "We crushed it today!" };
  } else if (missedDays > 0) {
    tone = {
      Icon: AlertTriangle,
      color: C.danger,
      subtitle: `Workout missed for ${missedDays} day${missedDays > 1 ? "s" : ""}.`,
    };
  }
  const { Icon, color, subtitle } = tone;

  return (
    <div className="rounded-lg p-3 mb-4 flex items-center gap-3" style={{ background: C.card, border: `1px solid ${color}` }}>
      <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: color, color: "#14171A" }}>
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <div className="text-sm font-bold" style={{ fontFamily: displayFont, color: C.text, letterSpacing: "0.02em" }}>
          WELCOME BACK, {USER_NAME}
        </div>
        <div className="text-xs mt-0.5" style={{ color }}>{subtitle}</div>
      </div>
    </div>
  );
}

export default function Tracker() {
  const [currentDay, setCurrentDay] = useState("day1");
  const [progress, setProgress] = useState({});
  const [weekMarks, setWeekMarks] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [missedDays, setMissedDays] = useState(0);
  const today = todayStr();

  const storageKey = `log:${today}:${currentDay}`;

  // Streak of consecutive no-activity days immediately before today, for the
  // greeting banner. Only counts if there's real history — a brand-new user
  // with no logs yet shouldn't see "missed" messaging.
  useEffect(() => {
    (async () => {
      let missed = 0;
      let sawAnyLog = false;
      for (let i = 1; i <= 30; i++) {
        const dt = new Date();
        dt.setDate(dt.getDate() - i);
        const key = dt.toISOString().slice(0, 10);
        const log = await getItem(`daylog:${key}`);
        if (log) sawAnyLog = true;
        if (log && log.completed > 0) break;
        missed += 1;
      }
      setMissedDays(sawAnyLog ? missed : 0);
    })();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoaded(false);
    (async () => {
      const val = await getItem(storageKey);
      if (!cancelled) {
        setProgress(val || {});
        setLoaded(true);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDay]);

  useEffect(() => {
    (async () => {
      const marks = {};
      const d = new Date();
      for (let i = 0; i < 7; i++) {
        const dt = new Date(d);
        dt.setDate(d.getDate() - i);
        const key = dt.toISOString().slice(0, 10);
        marks[key] = await getItem(`daylog:${key}`);
      }
      setWeekMarks(marks);
    })();
  }, [progress]);

  const persist = useCallback(async (nextProgress) => {
    await setItem(storageKey, nextProgress);
  }, [storageKey]);

  const dayDef = DAYS[currentDay];
  const totalExercises = totalExercisesFor(currentDay);

  const handleLog = useCallback((id, value) => {
    setProgress((prev) => {
      const next = { ...prev, [id]: value };
      persist(next);
      (async () => {
        const allEx = allExercisesFor(currentDay);
        const completed = allEx.filter((e) => (next[e.id] || 0) >= e.sets).length;
        const setsBySection = { warmup: 0, main: 0, dumbbell: 0, mobility: 0 };
        for (const ex of allEx) {
          const done = next[ex.id] || 0;
          setsBySection[sectionOf(currentDay, ex.id)] += done;
        }
        const summary = { day: currentDay, completed, total: totalExercises, setsBySection, updatedAt: Date.now() };
        await setItem(`daylog:${today}`, summary);
        setWeekMarks((m) => ({ ...m, [today]: summary }));
      })();
      return next;
    });
  }, [persist, currentDay, today, totalExercises]);

  const doneCount = Object.keys(progress).filter((k) => {
    const allEx = allExercisesFor(currentDay);
    const ex = allEx.find((e) => e.id === k);
    return ex && progress[k] >= ex.sets;
  }).length;

  const todayMark = weekMarks[today];
  const todayComplete = !!(todayMark && todayMark.total > 0 && todayMark.completed >= todayMark.total);

  // Day-plans (D1-D5/Rest) fully completed at least once in the last 7 days,
  // so the tab strip keeps showing "done" all week, not just on the day it happened.
  const completedDaysThisWeek = new Set(
    Object.values(weekMarks)
      .filter((m) => m && m.total > 0 && m.completed >= m.total)
      .map((m) => m.day)
  );

  const dayIdx = DAY_ORDER.indexOf(currentDay);
  const goRel = (delta) => {
    const next = DAY_ORDER[(dayIdx + delta + DAY_ORDER.length) % DAY_ORDER.length];
    setCurrentDay(next);
  };

  const weekLetters = [];
  {
    const d = new Date();
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(d);
      dt.setDate(d.getDate() - i);
      weekLetters.push({
        key: dt.toISOString().slice(0, 10),
        letter: dt.toLocaleDateString(undefined, { weekday: "narrow" }),
        isToday: i === 0,
      });
    }
  }

  const Icon = dayDef.icon;

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-5 pb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xl font-bold tracking-tight" style={{ fontFamily: displayFont, color: C.text, letterSpacing: "0.02em" }}>
            DAILY TRAINER
          </div>
          <div className="text-xs" style={{ color: C.muted }}>
            {new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}
          </div>
        </div>
      </div>

      <GreetingBanner todayComplete={todayComplete} missedDays={missedDays} />

      <div className="flex items-center justify-between mb-5 rounded-lg p-2" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        {weekLetters.map((w) => {
          const mark = weekMarks[w.key];
          const active = mark && mark.completed > 0;
          const full = mark && mark.total > 0 && mark.completed >= mark.total;
          return (
            <div key={w.key} className="flex flex-col items-center gap-1">
              <span className="text-[10px]" style={{ color: w.isToday ? C.text : C.faint }}>{w.letter}</span>
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{
                  background: full ? C.mobility : active ? C.main : "transparent",
                  border: `1px solid ${full ? C.mobility : active ? C.main : C.border}`,
                }}
              >
                {full && <Check size={11} color="#14171A" />}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button onClick={() => goRel(-1)} className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ background: C.card, border: `1px solid ${C.border}`, color: C.muted }}>
          <ChevronLeft size={16} />
        </button>
        <div className="flex-1 flex gap-1.5 overflow-x-auto">
          {DAY_ORDER.map((d) => (
            <button
              key={d}
              onClick={() => setCurrentDay(d)}
              className="relative px-3 py-1.5 rounded-md text-xs font-semibold shrink-0"
              style={{
                background: d === currentDay ? DAYS[d].color : C.card,
                color: d === currentDay ? "#14171A" : C.muted,
                border: `1px solid ${d === currentDay ? DAYS[d].color : C.border}`,
              }}
            >
              {DAY_SHORT[d]}
              {completedDaysThisWeek.has(d) && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full flex items-center justify-center"
                  style={{ background: C.mobility, border: `1px solid ${C.bg}` }}
                  aria-label={`${DAY_SHORT[d]} completed this week`}
                >
                  <Check size={9} color="#14171A" />
                </span>
              )}
            </button>
          ))}
        </div>
        <button onClick={() => goRel(1)} className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ background: C.card, border: `1px solid ${C.border}`, color: C.muted }}>
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: dayDef.color, color: "#14171A" }}>
            <Icon size={16} />
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: C.text }}>{dayDef.title}</div>
            <div className="text-[11px]" style={{ color: C.muted, fontFamily: monoFont }}>{doneCount}/{totalExercises} exercises done</div>
          </div>
        </div>
      </div>

      {!loaded ? (
        <div className="text-xs text-center py-10" style={{ color: C.muted }}>Loading…</div>
      ) : (
        <>
          {currentDay !== "rest" && (
            <Section title="Warm-up (before workout)" color={C.warmup} exercises={WARMUP} progress={progress} onLog={handleLog} />
          )}
          <Section title="Main workout (bodyweight)" color={dayDef.color} exercises={dayDef.main} progress={progress} onLog={handleLog} />
          <Section
            title="Dumbbell add-on (optional, free weights only)"
            color={C.dumbbell}
            exercises={dayDef.dumbbell}
            progress={progress}
            onLog={handleLog}
            note="Progressive overload: once every set feels easy at the top of the rep range, increase the weight by the smallest jump available (or add 1-2 reps/set first). Aim to progress roughly every 1-2 weeks."
          />
          <Section title="Mobility cool-down (after workout)" color={C.mobility} exercises={dayDef.mobility} progress={progress} onLog={handleLog} />
        </>
      )}

      <div className="text-[11px] text-center mt-4" style={{ color: C.faint }}>
        Tap the link icon on any exercise for a form reference. Progress saves automatically for today.
      </div>
    </div>
  );
}
