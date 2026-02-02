const BurnSummary = ({ exercise, duration, calories }) => {
  const totalBurn = duration && calories ? duration * calories : 0;

  return (
    <div className="w-72 bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded">
      <h2 className="text-xl font-bold mb-2">Workout Summary</h2>

      <p className="mb-2">
        <strong>Exercise:</strong> {exercise || "—"}
      </p>

      <p className="text-lg">
        <strong>Total Burn:</strong> {totalBurn.toFixed(2)} cal
      </p>
    </div>
  );
};

export default BurnSummary;