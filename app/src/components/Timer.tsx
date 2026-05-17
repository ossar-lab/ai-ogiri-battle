"use client";

interface TimerProps {
  timeLeft: number;
  total: number;
}

export default function Timer({ timeLeft, total }: TimerProps) {
  const pct = (timeLeft / total) * 100;
  const isUrgent = timeLeft <= 10;
  const color = isUrgent ? "#ef4444" : timeLeft <= 30 ? "#f59e0b" : "#8b5cf6";

  return (
    <div className="flex flex-col items-center gap-2">
      <span
        className={`text-4xl font-bold tabular-nums ${isUrgent ? "countdown-urgent text-red-400" : "text-white"}`}
      >
        {timeLeft}
      </span>
      <div className="w-48 h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
