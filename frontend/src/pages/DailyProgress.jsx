import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function DailyProgress() {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  const fetchProgress = async () => {
    const res = await api.get("/progress/today", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setData(res.data);
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  if (!data) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      {/* NAVBAR */}
      <Navbar showBack={true} /> {/* Back button goes to dashboard (Workouts) */}

      {/* PAGE CONTENT */}
      <div className="p-6">
        
        <h1 className="text-3xl font-bold text-center mb-8">
          Daily Progress 📅
        </h1>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
            <h2 className="text-gray-500">Workouts Today</h2>
            <p className="text-4xl font-bold text-blue-600 mt-2">
              {data.total_workouts}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
            <h2 className="text-gray-500">Calories Burned 🔥</h2>
            <p className="text-4xl font-bold text-red-500 mt-2">
              {data.total_calories}
            </p>
          </div>

        </div>

        <div className="mt-10 text-center text-gray-500">
          📅 {data.date}
        </div>
      </div>
    </div>
  );
}