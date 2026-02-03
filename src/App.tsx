import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const handleStart = () => {
    if (intervalRef.current === null) {
      intervalRef.current = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }
  };

  const handleStop = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleRestart = () => {
    handleStop();
    setCount(0);
    handleStart();
  };

  return (
    <>
      <section className="counter_section">
        <h2>Classic Timer</h2>
        <div>{count}</div>
        <div className="action_buttons">
          <button onClick={handleStart}>Start</button>
          <button onClick={handleStop}>Stop</button>
          <button onClick={handleRestart}>Restart</button>
        </div>
      </section>
    </>
  );
}

export default App;
