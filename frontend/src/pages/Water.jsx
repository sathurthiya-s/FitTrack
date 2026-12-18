import { useEffect, useState } from "react";
import { addWater, getTodayWater } from "../api/water";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Water() {
  const [total, setTotal] = useState(0);
  const goal = 3000; // 3L goal
  const navigate = useNavigate();

  const fetchWater = async () => {
    const res = await getTodayWater();
    setTotal(res.data.total_ml);
  };

  const handleAdd = async (amount) => {
    await addWater({ quantity: amount });
    fetchWater();
  };

  useEffect(() => {
    fetchWater();
  }, []);

  const percent = Math.min((total / goal) * 100, 100);

  return (
    <div className="min-hscreen">
        <Navbar />
    <div className="p-6 max-w-4xl mx-auto">

      {/* Back */}
      <button
        onClick={() => navigate("/workouts")}
        className="mb-4 bg-gray-200 px-4 py-2 rounded-lg"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-6">💧 Water Tracker</h1>

      {/* Progress Card */}
      <div className="bg-white shadow rounded-2xl p-6 mb-6">
        <h2 className="text-lg text-gray-500">Today's Intake</h2>
        <p className="text-3xl font-bold">{(total / 1000).toFixed(2)} L</p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-4 rounded-full mt-4">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Goal: 3 Liters
        </p>
      </div>

      {/* Quick Add Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[250, 500, 750, 1000].map((ml) => (
          <button
            key={ml}
            onClick={() => handleAdd(ml)}
            className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-xl shadow"
          >
            + {ml} ml
          </button>
        ))}
      </div>
    </div></div>
  );
}