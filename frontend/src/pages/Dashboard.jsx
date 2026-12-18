import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-100">

      <h1 className="text-4xl font-bold text-gray-800">
        FitTrack Dashboard 💪
      </h1>

      <p className="text-gray-600">
        Track your workouts and stay fit!
      </p>

      <button
        onClick={() => navigate("/workouts")}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Go to Workouts
      </button>

    </div>
  );
}