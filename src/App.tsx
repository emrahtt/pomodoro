import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DEFAULT_WORK_MINUTES = 25;
const DEFAULT_BREAK_MINUTES = 5;

type TimerMode = "work" | "break";

function toSeconds(minutes: number) {
  return minutes * 60;
}

function clampMinutes(value: number) {
  if (!Number.isFinite(value)) {
    return 1;
  }

  return Math.max(1, Math.min(180, Math.round(value)));
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function App() {
  const [mode, setMode] = useState<TimerMode>("work");
  const [workMinutes, setWorkMinutes] = useState(DEFAULT_WORK_MINUTES);
  const [breakMinutes, setBreakMinutes] = useState(DEFAULT_BREAK_MINUTES);
  const [remainingSeconds, setRemainingSeconds] = useState(toSeconds(DEFAULT_WORK_MINUTES));
  const [isRunning, setIsRunning] = useState(false);
  const [isAutomatic, setIsAutomatic] = useState(false);

  const activeMinutes = mode === "work" ? workMinutes : breakMinutes;
  const totalSeconds = useMemo(() => toSeconds(activeMinutes), [activeMinutes]);
  const progress = totalSeconds > 0 ? 1 - remainingSeconds / totalSeconds : 0;

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          setIsRunning(false);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  function applyDuration(nextMode: TimerMode, nextWorkMinutes = workMinutes, nextBreakMinutes = breakMinutes) {
    setRemainingSeconds(toSeconds(nextMode === "work" ? nextWorkMinutes : nextBreakMinutes));
  }

  function toggleAutomatic(checked: boolean) {
    setIsAutomatic(checked);

    if (checked) {
      setWorkMinutes(DEFAULT_WORK_MINUTES);
      setBreakMinutes(DEFAULT_BREAK_MINUTES);
      applyDuration(mode, DEFAULT_WORK_MINUTES, DEFAULT_BREAK_MINUTES);
    }
  }

  function updateWorkMinutes(value: number) {
    if (isAutomatic) {
      return;
    }

    const nextMinutes = clampMinutes(value);
    setWorkMinutes(nextMinutes);

    if (mode === "work") {
      setRemainingSeconds(toSeconds(nextMinutes));
    }
  }

  function updateBreakMinutes(value: number) {
    if (isAutomatic) {
      return;
    }

    const nextMinutes = clampMinutes(value);
    setBreakMinutes(nextMinutes);

    if (mode === "break") {
      setRemainingSeconds(toSeconds(nextMinutes));
    }
  }

  function switchMode(nextMode: TimerMode) {
    setMode(nextMode);
    setIsRunning(false);
    applyDuration(nextMode);
  }

  function resetTimer() {
    setIsRunning(false);
    applyDuration(mode);
  }

  return (
    <main className="app-shell">
      <section className="timer-card" aria-label="Pomodoro zamanlayici">
        <div className="header-row">
          <div>
            <p className="eyebrow">{mode === "work" ? "Calisma" : "Mola"}</p>
            <h1>Pomodoro</h1>
          </div>
          <label className="auto-toggle">
            <input
              checked={isAutomatic}
              onChange={(event) => toggleAutomatic(event.currentTarget.checked)}
              type="checkbox"
            />
            Otomatik 25/5
          </label>
        </div>

        <div className="timer-display" aria-live="polite">
          {formatTime(remainingSeconds)}
        </div>

        <div className="progress-track" aria-hidden="true">
          <div style={{ width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }} />
        </div>

        <div className="controls">
          <button type="button" onClick={() => setIsRunning((current) => !current)}>
            {isRunning ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={resetTimer}>
            Reset
          </button>
        </div>

        <div className="mode-controls" aria-label="Sayac modu">
          <button
            className={mode === "work" ? "active" : ""}
            onClick={() => switchMode("work")}
            type="button"
          >
            Calisma
          </button>
          <button
            className={mode === "break" ? "active" : ""}
            onClick={() => switchMode("break")}
            type="button"
          >
            Mola
          </button>
        </div>

        <div className="duration-grid">
          <label>
            Calisma dakikasi
            <input
              disabled={isAutomatic}
              min="1"
              max="180"
              onChange={(event) => updateWorkMinutes(Number(event.currentTarget.value))}
              type="number"
              value={workMinutes}
            />
          </label>
          <label>
            Mola dakikasi
            <input
              disabled={isAutomatic}
              min="1"
              max="180"
              onChange={(event) => updateBreakMinutes(Number(event.currentTarget.value))}
              type="number"
              value={breakMinutes}
            />
          </label>
        </div>
      </section>
    </main>
  );
}

export default App;
