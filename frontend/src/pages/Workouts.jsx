import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // ✅ SPA navigation
import api from "../api";

import Navbar from "../components/Navbar";
import Recommendations from "../components/Recommendations";
import WorkoutTimer from "../components/WorkoutTimer";

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [streak, setStreak] = useState({});
  const [badges, setBadges] = useState([]); // 🔹 Module 11
  const [showBadgePopup, setShowBadgePopup] = useState(null); // 🔹 Module 11 popup
  const [editingId, setEditingId] = useState(null);
  const [prevBadgeCount, setPrevBadgeCount] = useState(0);
  const [daily, setDaily] = useState({});
  const [upcoming, setUpcoming] = useState([]);

  const [form, setForm] = useState({
    workout_name: "",
    category: "Cardio",
    duration: "",
    calories_burned: "",
    workout_date: "",
  });

  const token = localStorage.getItem("token");

  // ------------------ FETCH WORKOUTS ------------------
  const fetchWorkouts = async () => {
    const res = await api.get("/workouts", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setWorkouts(res.data);
  };

  // ------------------ FETCH STREAK ------------------
  const fetchStreak = async () => {
    try {
      const res = await api.get("/streaks/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStreak(res.data);
    } catch (err) {
      console.error("Failed to fetch streak:", err);
    }
  };

  // ------------------ FETCH BADGES ------------------
  // ------------------ FETCH BADGES ------------------
  const fetchBadges = async () => {
    try {
      const res = await api.get("/badges/my", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBadges(res.data);

      // ✅ POPUP LOGIC (ADD THIS)
      if (res.data.length > 0) {
        const latest = res.data[res.data.length - 1];

        const lastShown = localStorage.getItem("lastBadgeTime");
        console.log(lastShown, latest)

        // show popup ONLY if new badge
        if (lastShown !== latest.earned_at) {
          setShowBadgePopup(latest);

          setTimeout(() => setShowBadgePopup(null), 4000);

          localStorage.setItem("lastBadgeTime", latest.earned_at);
        }
      }

    } catch (err) {
      console.error("Failed to fetch badges:", err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchWorkouts();
      await fetchStreak();
      await fetchBadges();

      // ✅ NEW

    };

    loadData();
  }, []);

  // ------------------ FORM HANDLERS ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/workouts/${editingId}`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingId(null);
    } else {
      await api.post("/workouts", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    setForm({
      workout_name: "",
      category: "Cardio",
      duration: "",
      calories_burned: "",
      workout_date: "",
    });

    fetchWorkouts();
    fetchStreak(); // 🔥 update streak after add/update
    fetchBadges(); // 🔹 update badges
  };

  const handleDelete = async (id) => {
    await api.delete(`/workouts/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchWorkouts();
    fetchStreak(); // 🔥 update streak after delete
    fetchBadges(); // 🔹 update badges
  };

  const handleEdit = (w) => {
    setForm({
      workout_name: w.workout_name,
      category: w.category,
      duration: w.duration,
      calories_burned: w.calories_burned,
      workout_date: w.workout_date,
    });
    setEditingId(w.id);
  };

  // ------------------ CALCULATIONS ------------------
  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce(
    (sum, w) => sum + Number(w.calories_burned || 0),
    0
  );
  const totalDuration = workouts.reduce(
    (sum, w) => sum + Number(w.duration || 0),
    0
  );
  // ------------------ MODULE 12 CALCULATIONS ------------------

  // Today's date
  const today = new Date().toLocaleDateString("en-CA");

  // Daily summary
  const todayWorkouts = workouts.filter(
    w => w.workout_date?.split("T")[0] === today
  );

  const todayCalories = todayWorkouts.reduce(
    (sum, w) => sum + Number(w.calories_burned || 0),
    0
  );

  // Upcoming workouts (future dates)
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const upcomingWorkouts = workouts.filter(
    w => new Date(w.workout_date) > todayStart
  );

  // Goal (example: 10 workouts goal)
  const goalTarget = 10;
  const goalProgress = Math.min((totalWorkouts / goalTarget) * 100, 100);

  return (
    <div>
      {/* NAVBAR */}
      <Navbar showBack={false} />

      <div className="min-h-screen bg-gray-100 p-6 pt-4">
        {/* HEADER + BUTTONS */}
       <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-2">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard 📊
            </h1>
            <p className="text-sm text-gray-500">
              Track your workouts and progress
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
    <div className="flex flex-wrap gap-2 justify-start">
        
  <Link
  to="/progress"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  📊 Daily Progress
</Link>

<Link
  to="/goals"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🎯 Goals
</Link>

<Link
  to="/reports"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  📊 Analytics
</Link>

<Link
  to="/workout-plans"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🗓 Plan Workouts
</Link>

<Link
  to="/exercises"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🏋️ Exercises
</Link>

<Link
  to="/nutrition"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🍽️ Nutrition
</Link>

<Link
  to="/water"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  💧 Water
</Link>

<Link
  to="/diet-plans"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🥗 Diet Plans
</Link>

<Link
  to="/meals"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🍽️ Meals
</Link>

<Link
  to="/nutritionists"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🧑‍⚕️ Nutritionists
</Link>

<Link
  to="/consultations"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  📜 History
</Link>
<Link
  to="/doctors"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 transition"
>
  👨‍⚕️ Doctors
</Link>

<Link
  to="/reminders"
  className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
             bg-blue-500 text-white text-sm font-medium 
             shadow-sm hover:bg-blue-600 hover:shadow-md 
             transition duration-200"
>
  🔔 Reminders
</Link>


         </div>  
          </div>
        </div>

        {/* ------------------ SUMMARY CARDS ------------------ */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h2 className="text-gray-500 text-sm">Total Workouts</h2>
            <p className="text-2xl font-bold text-blue-600">
              {totalWorkouts}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h2 className="text-gray-500 text-sm">Total Calories 🔥</h2>
            <p className="text-2xl font-bold text-red-500">
              {totalCalories}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h2 className="text-gray-500 text-sm">Total Duration ⏱</h2>
            <p className="text-2xl font-bold text-green-600">
              {totalDuration} min
            </p>
          </div>

          {/* 🔥 STREAK CARD */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-5 rounded-2xl shadow-md transform hover:scale-105 transition">
            <h2 className="text-sm font-medium uppercase">Current Streak</h2>
            <p className="text-2xl font-bold mt-2">
              {streak.current_streak || 0} days
            </p>
            <p className="text-sm mt-1">
              Longest: {streak.longest_streak || 0} days
            </p>
          </div>


          {/* ================== MODULE 12: PERSONAL DASHBOARD ================== */}
          {/* ================== MODULE 12 ================== */}
          {/* <div className="grid md:grid-cols-3 gap-7 mb-8"> */}

          {/* 🔹 DAILY SUMMARY */}
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h2 className="text-gray-500 text-sm">Today’s Summary 📅</h2>

            <p className="text-2xl font-bold text-blue-600 mt-2">
              {todayWorkouts.length}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {todayCalories} calories burned 🔥
            </p>
          </div>

          {/* 🔹 UPCOMING WORKOUTS */}
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h2 className="text-gray-500 text-sm">Upcoming Workouts 🗓</h2>

            {upcomingWorkouts.length === 0 ? (
              <p className="text-sm text-gray-400 mt-2">
                No upcoming workouts
              </p>
            ) : (
              <div className="mt-2 space-y-1">
                {upcomingWorkouts.slice(0, 2).map((w, i) => (
                  <p key={i} className="text-sm text-gray-600">
                    💪 {w.workout_name}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* 🔹 GOAL PROGRESS */}
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h2 className="text-gray-500 text-sm">Goal Progress 🎯</h2>

            <p className="text-2xl font-bold text-green-600 mt-2">
              {totalWorkouts} / {goalTarget}
            </p>

            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${goalProgress}%` }}
              ></div>
            </div>

            <p className="text-xs text-gray-400 mt-1">
              {goalProgress.toFixed(0)}% completed
            </p>
          </div>

          {/* </div> */}

<WorkoutTimer />
        </div>
       

        {/* ------------------ BADGES ------------------ */}
        <div className="bg-white p-6 rounded-2xl shadow-md mb-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Achievements 🏆</h2>
          {badges.length === 0 ? (
            <p className="text-gray-400">No badges yet. Keep going!</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {badges.map((b, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 rounded-2xl shadow-md flex flex-col items-center justify-center hover:scale-105 transform transition"
                >
                  {/* 🔹 Show emoji/icon properly */}
                  <span className="text-3xl">{b.icon}</span>
                  <p className="font-semibold mt-2 text-center text-sm">{b.name}</p>
                  <p className="text-xs text-gray-100 mt-1 text-center">{b.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 🔹 BADGE POPUP */}
        {showBadgePopup && (
          <div className="fixed top-5 right-5 bg-indigo-600 text-white p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce z-50">
            <span className="text-3xl">{showBadgePopup.icon}</span>
            <div>
              <p className="font-bold">{showBadgePopup.name}</p>
              <p className="text-sm">{showBadgePopup.description}</p>
            </div>
          </div>
        )}
         <Recommendations />

        {/* ------------------ FORM ------------------ */}
        <div className="bg-white p-7 rounded-2xl shadow-md mb-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            {editingId ? "Edit Workout ✏️" : "Add New Workout"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-4"
          >
            <input
              value={form.workout_name}
              placeholder="Workout Name"
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setForm({ ...form, workout_name: e.target.value })
              }
            />

            <select
              value={form.category}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              <option>Cardio</option>
              <option>Strength</option>
              <option>Yoga</option>
            </select>

            <input
              type="number"
              value={form.duration}
              placeholder="Duration (min)"
              className="p-3 border rounded-lg"
              onChange={(e) =>
                setForm({ ...form, duration: e.target.value })
              }
            />

            <input
              type="number"
              value={form.calories_burned}
              placeholder="Calories Burned"
              className="p-3 border rounded-lg"
              onChange={(e) =>
                setForm({ ...form, calories_burned: e.target.value })
              }
            />

            <input
              type="date"
              value={form.workout_date}
              className="p-3 border rounded-lg"
              onChange={(e) =>
                setForm({ ...form, workout_date: e.target.value })
              }
            />

            <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 col-span-2">
              {editingId ? "✏️ Update Workout" : "➕ Add Workout"}
            </button>
          </form>
        </div>

        {/* ------------------ WORKOUT LIST ------------------ */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((w) => (
            <div
              key={w.id}
              className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-lg font-semibold">
                💪 {w.workout_name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                🏷 {w.category}
              </p>

              <p className="text-sm mt-2">
                ⏱ {w.duration} min | 🔥 {w.calories_burned} kcal
              </p>

              <p className="text-sm text-gray-400 mt-1">
                📅 {w.workout_date}
              </p>

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => handleEdit(w)}
                  className="text-blue-500 hover:text-blue-700 text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(w.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}