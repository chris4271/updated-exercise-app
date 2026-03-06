import React, { useState } from "react";
import "./RepetitionStyle.css";

function RepetitionExercise({ name }) {
  const [count, setCount] = useState(0);
  const addRep = () => {
    setCount(count + 1);
  };
  const restartReps = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>{name}</h2>
      <p>Reps: {count}</p>
      <button onClick={addRep}>
        +1 Rep
      </button>
      <button onClick={restartReps}>
        Restart
      </button>
    </div>
  );
}

export default RepetitionExercise;