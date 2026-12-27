import { useEffect, useState } from "react";
import TimerDisplay from "./TimerDisplay";
import TimerControls from "./TimerControls";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const intervalId = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(intervalId);
  }, [isRunning]);

  return (
    <section className="panel">
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={() => setIsRunning((running) => !running)}
        onBack={() => setSeconds((s) => Math.max(0, s - 5))}
        onForward={() => setSeconds((s) => s + 5)}
        onReset={() => { setIsRunning(false); setSeconds(0); }}
      />
    </section>
  );
}

export default Timer;
