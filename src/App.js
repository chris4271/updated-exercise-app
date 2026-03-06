import React, { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import RunningExercise from "./components/RunningExercise";
import "./AppStyle.css";

function App() {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Push Ups", type: "repetition" },
    { name: "Plank", type: "duration" },
    { name: "Running", type: "running" },
  ];


  let screen;
  if (selectedExercise) {
    if (selectedExercise.type === "repetition") {
      screen = (
        <div>
          <RepetitionExercise name={selectedExercise.name} />
        </div>
      );
    } else if (selectedExercise.type === "duration") {
      screen = (
        <div>
          <DurationExercise name={selectedExercise.name} />
        </div>
      );
    } else if (selectedExercise.type === "running") {
      screen = (
        <div>
          <RunningExercise name={selectedExercise.name} />
        </div>
      );
    }
  } else {
    screen = (
      <div>
        <div class="colorbox"></div>
        <h1>Exercise!</h1>
        {exercises.map((exercise, index) => (
          <button
            key={index}
            onClick={() => setSelectedExercise(exercise)}
          >
            {exercise.name} ({exercise.type})
          </button>
        ))}
        <div class="colorbox"></div>
      </div>
    );
  }

  return <div style={{ padding: "20px" }}>{screen}</div>;
}

export default App;