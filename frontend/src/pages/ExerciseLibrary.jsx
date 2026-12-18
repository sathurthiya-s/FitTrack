import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";


function ExerciseLibrary() {
  const [exercises, setExercises] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // ✅ ADD TO WORKOUT + NOTIFICATION
  const handleAddToWorkout = async (exercise) => {
    try {
      if (!exercise || !exercise.id) {
        console.error("❌ Invalid exercise:", exercise);
        return;
      }

      const token = localStorage.getItem("token");

      // 1. Add workout
      const res = await api.post(
        `/exercises/add-to-workout/${exercise.id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 2. 🔔 CREATE NOTIFICATION
      await api.post(
        "/notifications",
        {
          message: `New workout added: ${exercise.name} 💪`,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // 3. Success feedback (non-blocking)
      console.log("✅ Workout added:", exercise.name);

      alert(res.data.message); // you can later replace with toast

    } catch (err) {
      console.error(err);
      alert("Unauthorized or failed to add exercise");
    }
  };

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      const res = await api.get("/exercises");
      setExercises(res.data);
    } catch (err) {
      console.error("Failed to fetch exercises:", err);
    }
  };

  const handleSearch = async () => {
    try {
      const res = await api.get(`/exercises/search?query=${search}`);
      setExercises(res.data);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  const filtered = exercises.filter((ex) =>
    category ? ex.category === category : true
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      
      {/* ✅ Navbar */}
      <Navbar showBack={true} />

      <div className="p-6 max-w-6xl mx-auto">
        <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Exercise Library 🏋️
        </h1>

        {/* 🔍 Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search exercise..."
            className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            🔍 Search
          </button>

          <select
            className="border p-3 rounded-lg"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            <option value="Cardio">Cardio</option>
            <option value="Strength">Strength</option>
            <option value="Yoga">Yoga</option>
          </select>
        </div>

        {/* 🧾 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((ex) => (
            <div
              key={ex.id}
              className="bg-white shadow-md rounded-2xl p-5 hover:shadow-xl transition"
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {ex.name}
              </h2>

              <span className="inline-block text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded mt-1">
                {ex.category}
              </span>

              <p className="mt-3 text-gray-600">{ex.description}</p>

              <p className="mt-2 text-sm text-indigo-600 font-medium">
                ⏱ {ex.duration} mins
              </p>

              <button
                onClick={() => handleAddToWorkout(ex)}  // ✅ CORRECT
                className="mt-4 w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg hover:scale-105 transition active:scale-95"
              >
                ➕ Add to Workout
              </button>
            </div>
          ))}
        </div>

        {/* ❌ No Results */}
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No exercises found
          </p>
        )}
      </div>
    </div>
  );
}

export default ExerciseLibrary;