import { useState } from "react";
import "./App.css";
import WorkoutForm from "./components/WorkoutForm";
import BurnSummary from "./components/BurnSummary";


function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCalories("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="grid md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow-lg">
        
        <WorkoutForm
          exercise={exercise}
          setExercise={setExercise}
          duration={duration}
          setDuration={setDuration}
          calories={calories}
          setCalories={setCalories}
          clearLog={clearLog}
        />

        <BurnSummary
          exercise={exercise}
          duration={duration}
          calories={calories}
        />

      </div>
    </div>
  );
}

export default App;
