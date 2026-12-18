// src/pages/StreakTracker.jsx

import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import Confetti from "react-confetti";

export default function StreakTracker() {
  const [streak, setStreak] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchStreak();
  }, []);

  const fetchStreak = async () => {
    try {
      const res = await api.get("/streaks/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStreak(res.data);

      // Show confetti if new milestone reached
      if (res.data.current_streak && res.data.current_streak % 7 === 0) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    } catch (err) {
      console.error("Failed to fetch streak:", err);
    }
  };

  const currentStreakPercent = Math.min((streak.current_streak || 0) * 3, 100);

  return (
    <div className="min-h-screen bg-gray-50">
      {showConfetti && <Confetti />}
      <Navbar showBack={true} />

      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Workout Streak 🔥
        </h1>

        {/* STREAK CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {/* Current Streak Circular Card */}
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-center items-center transform hover:scale-105 transition">
            <h2 className="text-sm font-medium text-gray-500 uppercase mb-3">
              Current Streak
            </h2>
            <div className="w-32 h-32">
              <CircularProgressbar
                value={currentStreakPercent}
                text={`${streak.current_streak || 0}d`}
                styles={buildStyles({
                  textColor: "#4F46E5",
                  pathColor: "#6366F1",
                  trailColor: "#E5E7EB",
                })}
              />
            </div>
          </div>

          {/* Longest Streak Card */}
          <div className="bg-gradient-to-r from-green-500 to-teal-400 text-white p-6 rounded-xl shadow-lg flex flex-col justify-center items-center transform hover:scale-105 transition">
            <h2 className="text-sm font-medium uppercase mb-2">Longest Streak</h2>
            <p className="text-3xl font-bold">{streak.longest_streak || 0} days</p>
          </div>

          {/* Last Workout Card */}
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-center items-center transform hover:scale-105 transition">
            <h2 className="text-sm font-medium text-gray-500 uppercase mb-2">
              Last Workout
            </h2>
            <p className="text-lg font-semibold text-gray-800 mt-1">
              {streak.last_workout_date
                ? new Date(streak.last_workout_date).toLocaleDateString()
                : "N/A"}
            </p>
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-10">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Achievements 🏆</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            {streak.current_streak >= 7 && <li>🔥 7-day streak achieved!</li>}
            {streak.current_streak >= 30 && <li>🏅 30-day streak achieved!</li>}
            {streak.longest_streak >= 100 && <li>🌟 100-day all-time streak!</li>}
            {streak.current_streak === 0 && <li>⚡ Start your streak today!</li>}
          </ul>
        </div>

        {/* QUICK TIP CARD */}
        <div className="bg-indigo-50 p-6 rounded-xl shadow-lg text-indigo-800">
          <h2 className="font-semibold mb-2">💡 Tip</h2>
          <p>
            Consistency is key! Try to log at least one workout daily to maintain your streak.
          </p>
        </div>
      </div>
    </div>
  );
}