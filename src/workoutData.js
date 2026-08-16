import { Flame, Wind, Dumbbell, Moon, Activity } from "lucide-react";

export const C = {
  bg: "#14171A",
  card: "#1D2226",
  cardAlt: "#242A30",
  border: "#2C333A",
  text: "#ECECEA",
  muted: "#8B939A",
  faint: "#5B6268",
  warmup: "#5B8DEF",
  main: "#FFB020",
  mobility: "#3FA796",
  rest: "#B18CFF",
  danger: "#E0576A",
  dumbbell: "#E0576A",
};

export const displayFont = "'Arial Narrow', 'Helvetica Neue', Arial, sans-serif";
export const monoFont = "ui-monospace, SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, monospace";

export const WARMUP = [
  { id: "w1", name: "Light march / jog in place", sets: 1, timed: true, target: 120, label: "2 min" },
  { id: "w2", name: "Arm circles (fwd + back)", sets: 1, timed: false, label: "10 each direction" },
  { id: "w3", name: "Leg swings (front-back, side-side)", sets: 1, timed: false, label: "10/leg each direction" },
  { id: "w4", name: "Bodyweight squats (easy pace)", sets: 1, timed: false, label: "10 reps" },
  { id: "w5", name: "Torso twists", sets: 1, timed: false, label: "10/side" },
];

export const DAYS = {
  day1: {
    title: "Full Body Strength A",
    icon: Dumbbell,
    color: C.main,
    main: [
      { id: "d1e1", name: "Squats", sets: 3, timed: false, label: "12 reps" },
      { id: "d1e2", name: "Push-ups (knee variation if needed)", sets: 3, timed: false, label: "10 reps" },
      { id: "d1e3", name: "Glute bridges", sets: 3, timed: false, label: "15 reps" },
      { id: "d1e4", name: "Plank", sets: 3, timed: true, target: 30, label: "30 sec" },
      { id: "d1e5", name: "Superman holds", sets: 3, timed: false, label: "12 reps" },
    ],
    dumbbell: [
      { id: "d1db1", name: "Dumbbell goblet squats", sets: 3, timed: false, label: "12 reps" },
      { id: "d1db2", name: "Dumbbell bent-over rows", sets: 3, timed: false, label: "10 reps" },
      { id: "d1db3", name: "Dumbbell Romanian deadlifts", sets: 3, timed: false, label: "10 reps" },
      { id: "d1db4", name: "Dumbbell overhead press", sets: 3, timed: false, label: "10 reps" },
    ],
    mobility: [
      { id: "d1m1", name: "Hip circles", sets: 1, timed: false, label: "8/side" },
      { id: "d1m2", name: "World's greatest stretch", sets: 1, timed: false, label: "5/side" },
      { id: "d1m3", name: "Thoracic rotations (quadruped)", sets: 1, timed: false, label: "8/side" },
    ],
  },
  day2: {
    title: "Conditioning + Core",
    icon: Flame,
    color: C.main,
    main: [
      { id: "d2e1", name: "Jumping jacks (1 min on / 1 min off)", sets: 5, timed: true, target: 60, label: "5 rounds" },
      { id: "d2e2", name: "Mountain climbers", sets: 3, timed: false, label: "20 reps" },
      { id: "d2e3", name: "Bicycle crunches", sets: 3, timed: false, label: "20 reps" },
      { id: "d2e4", name: "Side plank", timed: true, target: 20, label: "20 sec", perSide: true },
    ],
    dumbbell: [
      { id: "d2db1", name: "Dumbbell thrusters", sets: 3, timed: false, label: "10 reps" },
      { id: "d2db2", name: "Dumbbell renegade rows", sets: 3, timed: false, label: "8 reps/side" },
      { id: "d2db3", name: "Weighted Russian twists", sets: 3, timed: false, label: "20 reps" },
      { id: "d2db4", name: "Dumbbell farmer's carry", sets: 3, timed: true, target: 30, label: "30 sec" },
    ],
    mobility: [
      { id: "d2m1", name: "Cat-cow", sets: 1, timed: false, label: "10 reps" },
      { id: "d2m2", name: "Seated forward fold", sets: 1, timed: true, target: 30, label: "30 sec" },
      { id: "d2m3", name: "Ankle circles", sets: 1, timed: false, label: "10/side each direction" },
    ],
  },
  day3: {
    title: "Full Body Strength B",
    icon: Dumbbell,
    color: C.main,
    main: [
      { id: "d3e1", name: "Reverse lunges", sets: 3, timed: false, label: "10 reps/leg" },
      { id: "d3e2", name: "Pike push-ups", sets: 3, timed: false, label: "8 reps" },
      { id: "d3e3", name: "Single-leg glute bridge", sets: 3, timed: false, label: "10 reps/leg" },
      { id: "d3e4", name: "Bird-dogs", sets: 3, timed: false, label: "10 reps/side" },
      { id: "d3e5", name: "Wall sit", sets: 3, timed: true, target: 30, label: "30 sec" },
    ],
    dumbbell: [
      { id: "d3db1", name: "Dumbbell step-ups", sets: 3, timed: false, label: "10 reps/leg" },
      { id: "d3db2", name: "Single-arm dumbbell row", sets: 3, timed: false, label: "10 reps/side" },
      { id: "d3db3", name: "Dumbbell lateral raises", sets: 3, timed: false, label: "12 reps" },
      { id: "d3db4", name: "Dumbbell floor press", sets: 3, timed: false, label: "10 reps" },
    ],
    mobility: [
      { id: "d3m1", name: "90/90 hip switches", sets: 1, timed: false, label: "6/side" },
      { id: "d3m2", name: "Shoulder dislocates (towel/band)", sets: 1, timed: false, label: "10 reps" },
      { id: "d3m3", name: "Deep squat hold", sets: 1, timed: true, target: 40, label: "30-45 sec" },
    ],
  },
  day4: {
    title: "Conditioning + Mobility",
    icon: Wind,
    color: C.main,
    main: [
      { id: "d4e1", name: "Brisk walk / jog / stair climbs", sets: 1, timed: true, target: 900, label: "15-20 min" },
      { id: "d4e2", name: "Bodyweight squats (pace, not heavy)", sets: 3, timed: false, label: "15 reps" },
      { id: "d4e3", name: "Burpees", sets: 3, timed: false, label: "8 reps" },
    ],
    dumbbell: [
      { id: "d4db1", name: "Dumbbell swings", sets: 3, timed: false, label: "15 reps" },
      { id: "d4db2", name: "Dumbbell push press", sets: 3, timed: false, label: "10 reps" },
      { id: "d4db3", name: "Weighted step-ups", sets: 3, timed: false, label: "10 reps/leg" },
    ],
    mobility: [
      { id: "d4m1", name: "Hip flexor stretch", timed: true, target: 30, label: "30 sec", perSide: true },
      { id: "d4m2", name: "Hamstring stretch", timed: true, target: 30, label: "30 sec", perSide: true },
      { id: "d4m3", name: "Spinal twist", timed: true, target: 30, label: "30 sec", perSide: true },
      { id: "d4m4", name: "Calf stretch", timed: true, target: 30, label: "30 sec", perSide: true },
    ],
  },
  day5: {
    title: "Active Recovery + Extra Cardio",
    icon: Activity,
    color: C.main,
    main: [
      { id: "d5e1", name: "Brisk walk / light cycle / swim (Zone 2 pace)", sets: 1, timed: true, target: 1500, label: "25-30 min, conversational effort" },
      { id: "d5e2", name: "Standing marching / step-touch", sets: 2, timed: true, target: 60, label: "1 min, optional if indoors" },
    ],
    dumbbell: [],
    mobility: [
      { id: "d5m1", name: "Hip circles", sets: 1, timed: false, label: "8/side" },
      { id: "d5m2", name: "90/90 hip switches", sets: 1, timed: false, label: "6/side" },
      { id: "d5m3", name: "Deep squat hold", sets: 1, timed: true, target: 45, label: "45 sec" },
      { id: "d5m4", name: "Hamstring + calf stretch", timed: true, target: 30, label: "30 sec", perSide: true },
    ],
  },
  rest: {
    title: "Rest Day Mobility",
    icon: Moon,
    color: C.rest,
    main: [
      { id: "r1", name: "Neck circles / side tilts", sets: 1, timed: false, label: "5/side" },
      { id: "r2", name: "Shoulder rolls", sets: 1, timed: false, label: "10 reps" },
      { id: "r3", name: "Cat-cow", sets: 1, timed: false, label: "10 reps" },
      { id: "r4", name: "Hip circles", sets: 1, timed: false, label: "8/side" },
      { id: "r5", name: "90/90 hip switches", sets: 1, timed: false, label: "6/side" },
      { id: "r6", name: "Deep squat hold", sets: 1, timed: true, target: 45, label: "45 sec" },
      { id: "r7", name: "Hamstring + calf stretch", timed: true, target: 30, label: "30 sec", perSide: true },
      { id: "r8", name: "Ankle circles", sets: 1, timed: false, label: "10/side each direction" },
    ],
    dumbbell: [],
    mobility: [],
  },
};

// Exercises flagged `perSide` are logged and timed independently per leg/side
// rather than sharing one anonymous timer across both — split each into a
// distinct Left/Right entry before the app ever reads DAYS.
function expandPerSide(list) {
  const out = [];
  for (const ex of list) {
    if (ex.perSide) {
      const { perSide: _drop, ...base } = ex;
      out.push({ ...base, id: base.id + "l", name: `${base.name} — Left`, sets: 1 });
      out.push({ ...base, id: base.id + "r", name: `${base.name} — Right`, sets: 1 });
    } else {
      out.push(ex);
    }
  }
  return out;
}

for (const dayKey of Object.keys(DAYS)) {
  DAYS[dayKey].main = expandPerSide(DAYS[dayKey].main);
  DAYS[dayKey].dumbbell = expandPerSide(DAYS[dayKey].dumbbell);
  DAYS[dayKey].mobility = expandPerSide(DAYS[dayKey].mobility);
}

export const DAY_ORDER = ["day1", "day2", "day3", "day4", "day5", "rest"];
export const DAY_SHORT = { day1: "D1", day2: "D2", day3: "D3", day4: "D4", day5: "D5", rest: "Rest" };

// Which section an exercise id belongs to, for dashboard breakdowns.
export function sectionOf(dayKey, exerciseId) {
  if (dayKey !== "rest" && WARMUP.some((e) => e.id === exerciseId)) return "warmup";
  const dayDef = DAYS[dayKey];
  if (dayDef.main.some((e) => e.id === exerciseId)) return "main";
  if (dayDef.dumbbell.some((e) => e.id === exerciseId)) return "dumbbell";
  if (dayDef.mobility.some((e) => e.id === exerciseId)) return "mobility";
  return "main";
}

export function allExercisesFor(dayKey) {
  const dayDef = DAYS[dayKey];
  return [
    ...(dayKey !== "rest" ? WARMUP : []),
    ...(dayDef.main || []),
    ...(dayDef.dumbbell || []),
    ...(dayDef.mobility || []),
  ];
}

export function totalExercisesFor(dayKey) {
  return allExercisesFor(dayKey).length;
}

// A day counts as "done" either because every exercise was logged, or because
// the user explicitly closed it out despite leaving some exercises unlogged.
export function isDayDone(mark) {
  return !!(mark && (mark.manuallyCompleted || (mark.total > 0 && mark.completed >= mark.total)));
}
