import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, RotateCcw, ExternalLink, Check, Info, Minus, Plus } from "lucide-react";
import { C, monoFont } from "../workoutData";

export function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function refUrl(name) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(name + " proper form tutorial")}`;
}

function beep(freq = 880, dur = 0.15) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start();
    osc.stop(ctx.currentTime + dur);
    osc.onended = () => ctx.close();
  } catch {
    /* audio not available, fail silently */
  }
}

export function ExerciseTimer({ target, onComplete, color }) {
  const [remaining, setRemaining] = useState(target);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setRemaining(target);
    setRunning(false);
  }, [target]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            beep(1046, 0.25);
            onComplete && onComplete();
            return target;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const pct = ((target - remaining) / target) * 100;

  return (
    <div className="flex items-center gap-3 mt-2">
      <div
        className="flex-1 h-8 rounded-md relative overflow-hidden"
        style={{ background: "#101316", border: `1px solid ${C.border}` }}
      >
        <div className="h-full transition-all" style={{ width: `${pct}%`, background: color, opacity: 0.35 }} />
        <div
          className="absolute inset-0 flex items-center justify-center text-sm tracking-widest"
          style={{ fontFamily: monoFont, color: C.text }}
        >
          {fmt(remaining)}
        </div>
      </div>
      <button
        onClick={() => setRunning((r) => !r)}
        className="w-8 h-8 rounded-md flex items-center justify-center shrink-0"
        style={{ background: color, color: "#14171A" }}
        aria-label={running ? "Pause timer" : "Start timer"}
      >
        {running ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <button
        onClick={() => { setRunning(false); setRemaining(target); }}
        className="w-8 h-8 rounded-md flex items-center justify-center shrink-0"
        style={{ background: C.cardAlt, color: C.muted, border: `1px solid ${C.border}` }}
        aria-label="Reset timer"
      >
        <RotateCcw size={14} />
      </button>
    </div>
  );
}

export function RestBadge({ seconds, onDone }) {
  const [remaining, setRemaining] = useState(seconds);
  useEffect(() => {
    if (remaining <= 0) { onDone && onDone(); return; }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [remaining, onDone]);
  return (
    <div
      className="mt-2 text-xs px-2 py-1 rounded inline-flex items-center gap-1.5"
      style={{ background: "#101316", color: C.muted, border: `1px solid ${C.border}`, fontFamily: monoFont }}
    >
      Rest {fmt(remaining)}
    </div>
  );
}

export function ExerciseCard({ ex, done, reps, onLog, sectionColor }) {
  const [showRest, setShowRest] = useState(false);
  const [repsInput, setRepsInput] = useState(() => parseInt(ex.label, 10) || 1);
  const complete = done >= ex.sets;
  const repsLog = reps || [];

  const logSet = useCallback(() => {
    if (done >= ex.sets) return;
    if (ex.timed) {
      onLog(Math.min(done + 1, ex.sets));
    } else {
      onLog(Math.min(done + 1, ex.sets), [...repsLog, repsInput]);
    }
    if (done + 1 < ex.sets) setShowRest(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, ex.sets, ex.timed, onLog, repsInput]);

  return (
    <div className="rounded-lg p-3 mb-2" style={{ background: C.card, border: `1px solid ${C.border}`, opacity: complete ? 0.6 : 1 }}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-medium truncate" style={{ color: C.text }}>{ex.name}</div>
          <div className="text-xs mt-0.5" style={{ color: C.muted }}>
            {ex.sets > 1 ? `${ex.sets} sets × ` : ""}{ex.label}
          </div>
        </div>
        <a
          href={refUrl(ex.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center"
          style={{ background: C.cardAlt, border: `1px solid ${C.border}`, color: C.muted }}
          aria-label={`Reference for ${ex.name}`}
        >
          <ExternalLink size={13} />
        </a>
      </div>

      <div className="flex items-center gap-1.5 mt-2">
        {Array.from({ length: ex.sets }).map((_, i) => (
          <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: i < done ? sectionColor : C.border }} />
        ))}
        <span className="text-xs ml-1" style={{ color: C.faint, fontFamily: monoFont }}>{done}/{ex.sets}</span>
      </div>

      {!ex.timed && repsLog.length > 0 && (
        <div className="text-[11px] mt-1" style={{ color: C.faint, fontFamily: monoFont }}>
          Logged: {repsLog.join(", ")} reps
        </div>
      )}

      {ex.timed && !complete && <ExerciseTimer target={ex.target} color={sectionColor} onComplete={logSet} />}

      {!ex.timed && !complete && (
        <div className="flex items-center gap-1.5 mt-2">
          <span className="text-xs" style={{ color: C.muted }}>Reps done:</span>
          <button
            onClick={() => setRepsInput((r) => Math.max(0, r - 1))}
            className="w-6 h-6 rounded flex items-center justify-center shrink-0"
            style={{ background: C.cardAlt, color: C.muted, border: `1px solid ${C.border}` }}
            aria-label="Decrease reps"
          >
            <Minus size={11} />
          </button>
          <span className="text-xs w-6 text-center" style={{ color: C.text, fontFamily: monoFont }}>{repsInput}</span>
          <button
            onClick={() => setRepsInput((r) => r + 1)}
            className="w-6 h-6 rounded flex items-center justify-center shrink-0"
            style={{ background: C.cardAlt, color: C.muted, border: `1px solid ${C.border}` }}
            aria-label="Increase reps"
          >
            <Plus size={11} />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 mt-2 flex-wrap">
        {!complete ? (
          <button onClick={logSet} className="text-xs px-3 py-1.5 rounded-md font-medium" style={{ background: sectionColor, color: "#14171A" }}>
            {ex.timed ? "Mark set done" : "Log set"}
          </button>
        ) : (
          <div className="text-xs px-3 py-1.5 rounded-md font-medium flex items-center gap-1" style={{ color: sectionColor }}>
            <Check size={13} /> Done
          </div>
        )}
        {done > 0 && (
          <button
            onClick={() => onLog(0, [])}
            className="text-xs px-2.5 py-1.5 rounded-md font-medium flex items-center gap-1"
            style={{ background: C.cardAlt, color: C.muted, border: `1px solid ${C.border}` }}
            aria-label={`Reset logged progress for ${ex.name}`}
          >
            <RotateCcw size={12} /> Reset
          </button>
        )}
        {showRest && !complete && <RestBadge seconds={60} onDone={() => setShowRest(false)} />}
      </div>
    </div>
  );
}

export function Section({ title, color, exercises, progress, onLog, note }) {
  if (!exercises || exercises.length === 0) return null;
  return (
    <div className="mb-5">
      <div className="text-xs font-bold tracking-wider uppercase mb-2 flex items-center gap-2" style={{ color, letterSpacing: "0.08em" }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
        {title}
      </div>
      {note && (
        <div className="flex items-start gap-2 text-xs rounded-md p-2 mb-2" style={{ background: C.cardAlt, border: `1px solid ${C.border}`, color: C.muted }}>
          <Info size={13} className="shrink-0 mt-0.5" style={{ color }} />
          <span>{note}</span>
        </div>
      )}
      {exercises.map((ex) => (
        <ExerciseCard
          key={ex.id}
          ex={ex}
          done={progress[ex.id] || 0}
          reps={progress[`${ex.id}__reps`]}
          sectionColor={color}
          onLog={(v, r) => onLog(ex.id, v, r)}
        />
      ))}
    </div>
  );
}
