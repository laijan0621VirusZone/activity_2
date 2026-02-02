const WorkoutForm = ({
  exercise,
  setExercise,
  duration,
  setDuration,
  calories,
  setCalories,
  clearLog
}) => {
  return (
    <div className="w-72">
      <h2 className="text-xl font-bold mb-4">Workout Details</h2>

      <input
        type="text"
        placeholder="Exercise Name"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
        className="w-full mb-3 p-2 border rounded"
      />

      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="w-full mb-3 p-2 border rounded"
      />

      <input
        type="number"
        placeholder="Calories per minute"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />

      <button
        onClick={clearLog}
        className="w-full bg-gray-300 hover:bg-gray-400 p-2 rounded font-semibold"
      >
        Clear Log
      </button>
    </div>
  );
};

export default WorkoutForm;