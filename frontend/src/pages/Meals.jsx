import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Meals() {
  const [meals, setMeals] = useState([]);
  const [summary, setSummary] = useState({});

  // 🎯 DAILY TARGETS (you can change later)
  const goals = {
    calories: 2000,
    protein: 100,
    carbs: 250,
    fats: 70
  };

  const [form, setForm] = useState({
    meal_type: "Breakfast",
    food_name: "",
    calories: "",
    protein: "",
    carbs: "",
    fats: ""
  });

  useEffect(() => {
    fetchMeals();
    fetchSummary();
  }, []);

  const fetchMeals = async () => {
    const res = await api.get("/meals");
    setMeals(res.data);
  };

  const fetchSummary = async () => {
    const res = await api.get("/meals/summary");
    setSummary(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/meals", form);

    setForm({
      meal_type: "Breakfast",
      food_name: "",
      calories: "",
      protein: "",
      carbs: "",
      fats: ""
    });

    fetchMeals();
    fetchSummary();
  };

  // 📊 PROGRESS CALCULATOR
  const getProgress = (value, goal) => {
    return Math.min(((value || 0) / goal) * 100, 100);
  };

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto space-y-8">
        <Link
          to="/workouts"
          className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
        >
          ← Dashboard
        </Link>

        <h1 className="text-3xl font-bold">🍽️ Meal Tracking</h1>

        {/* 🔥 SUMMARY CARDS */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-blue-500 text-white p-4 rounded-xl">
            🔥 Calories: {summary.calories || 0}
          </div>
          <div className="bg-green-500 text-white p-4 rounded-xl">
            💪 Protein: {summary.protein || 0}
          </div>
          <div className="bg-yellow-500 text-white p-4 rounded-xl">
            🍞 Carbs: {summary.carbs || 0}
          </div>
          <div className="bg-red-500 text-white p-4 rounded-xl">
            🥑 Fats: {summary.fats || 0}
          </div>
        </div>

        {/* 🧠 NUTRITION DASHBOARD (NEW) */}
        <div className="bg-white p-6 rounded-2xl shadow space-y-4">
          <h2 className="text-xl font-bold">📊 Nutrition Dashboard</h2>

          {/* Calories */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>🔥 Calories</span>
              <span>{summary.calories || 0} / {goals.calories}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${getProgress(summary.calories, goals.calories)}%` }}
              ></div>
            </div>
          </div>

          {/* Protein */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>💪 Protein</span>
              <span>{summary.protein || 0} / {goals.protein}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{ width: `${getProgress(summary.protein, goals.protein)}%` }}
              ></div>
            </div>
          </div>

          {/* Carbs */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>🍞 Carbs</span>
              <span>{summary.carbs || 0} / {goals.carbs}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-yellow-500 h-3 rounded-full"
                style={{ width: `${getProgress(summary.carbs, goals.carbs)}%` }}
              ></div>
            </div>
          </div>

          {/* Fats */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>🥑 Fats</span>
              <span>{summary.fats || 0} / {goals.fats}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-red-500 h-3 rounded-full"
                style={{ width: `${getProgress(summary.fats, goals.fats)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* ➕ ADD MEAL */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow grid md:grid-cols-2 gap-4"
        >
          <select
            value={form.meal_type}
            onChange={(e) =>
              setForm({ ...form, meal_type: e.target.value })
            }
            className="p-3 border rounded-lg"
          >
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Snacks</option>
          </select>

          <input
            placeholder="Food Name"
            value={form.food_name}
            onChange={(e) =>
              setForm({ ...form, food_name: e.target.value })
            }
            className="p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Calories"
            value={form.calories}
            onChange={(e) =>
              setForm({ ...form, calories: e.target.value })
            }
            className="p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Protein"
            value={form.protein}
            onChange={(e) =>
              setForm({ ...form, protein: e.target.value })
            }
            className="p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Carbs"
            value={form.carbs}
            onChange={(e) =>
              setForm({ ...form, carbs: e.target.value })
            }
            className="p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Fats"
            value={form.fats}
            onChange={(e) =>
              setForm({ ...form, fats: e.target.value })
            }
            className="p-3 border rounded-lg"
          />

          <button className="bg-green-500 text-white p-3 rounded-lg md:col-span-2">
            Add Meal
          </button>
        </form>

        {/* 📋 MEAL LIST */}
        <div className="grid md:grid-cols-2 gap-4">
          {meals.map((m) => (
            <div key={m.id} className="bg-white p-4 rounded-xl shadow">
              <p className="font-semibold">{m.food_name}</p>
              <p className="text-sm text-gray-500">{m.meal_type}</p>
              <p>🔥 {m.calories} kcal</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}