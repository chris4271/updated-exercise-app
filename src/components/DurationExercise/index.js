import React, { useState, useEffect } from "react";
import "./DurationStyle.css";

function DurationExercise({ name }) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const restartTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const zeroingMinutes = String(minutes).padStart(2, "0");
  const zeroingSeconds = String(remainingSeconds).padStart(2, "0");

  return (
    <div>
      <h2>{name}</h2>
      <p>{zeroingMinutes}:{zeroingSeconds}</p>

      <button onClick={startTimer} disabled={isRunning}>
        Start
      </button>

      <button onClick={restartTimer}>
        Restart
      </button>
    </div>
  );
}

export default DurationExercise;