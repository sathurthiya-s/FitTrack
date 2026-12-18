import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function DietPlans() {
  const [plans, setPlans] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    goal_type: "Weight Loss",
    daily_calories: "",
    duration: ""
  });

  // Recommended Diet Plans
  const [recForm, setRecForm] = useState({
    goal: "weight_loss",
    calories: 1800,
    activity_level: "moderate"
  });
  const [recommendedPlans, setRecommendedPlans] = useState([]);

  useEffect(() => {
    fetchPlans();
  }, []);

  // 📥 FETCH EXISTING DIET PLANS
  const fetchPlans = async () => {
    try {
      const res = await api.get("/diet-plans");
      setPlans(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ➕ ADD NEW DIET PLAN
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.post("/diet-plans", form);

    alert("Diet Plan added ✅");

    // 🔔 CREATE NOTIFICATION (ADDED ONLY THIS PART)
    await api.post(
      "/notifications",
      {
        message: `New diet plan added: ${form.title} 🥗`,
      }
    );

    setForm({
      title: "",
      description: "",
      goal_type: "Weight Loss",
      daily_calories: "",
      duration: ""
    });

    fetchPlans();
  } catch {
    alert("Error adding plan ❌");
  }
};

  // 🥗 GET RECOMMENDED DIET PLAN
  const handleRecommend = async () => {
    try {
      setRecommendedPlans([]); // clear old cards
      const payload = {
        goal: recForm.goal,
        calories: Number(recForm.calories), // ensure number
        activity_level: recForm.activity_level
      };
      console.log("Sending payload:", payload); // debug

      const res = await api.post("/api/diet-recommendation", payload);
      console.log("Response:", res.data); // debug

      setRecommendedPlans(res.data.diet_plans); // update state
    } catch (err) {
      console.error(err);
      alert("Error fetching recommendations ❌");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto space-y-8">

        {/* 🔙 BACK */}
        <Link
          to="/workouts"
          className="bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition inline-block"
        >
          ← Dashboard
        </Link>

        <h1 className="text-3xl font-bold">
          🥗 Diet Plans
        </h1>

        {/* 🔥 ADD NEW DIET PLAN FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow grid md:grid-cols-2 gap-4"
        >
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="p-3 border rounded-lg"
            required
          />
          <select
            value={form.goal_type}
            onChange={(e) => setForm({ ...form, goal_type: e.target.value })}
            className="p-3 border rounded-lg"
          >
            <option>Weight Loss</option>
            <option>Muscle Gain</option>
            <option>Maintenance</option>
          </select>
          <input
            type="number"
            placeholder="Daily Calories"
            value={form.daily_calories}
            onChange={(e) => setForm({ ...form, daily_calories: e.target.value })}
            className="p-3 border rounded-lg"
            required
          />
          <input
            type="number"
            placeholder="Duration (days)"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            className="p-3 border rounded-lg"
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="p-3 border rounded-lg md:col-span-2"
            required
          />
          <button className="bg-green-500 text-white p-3 rounded-lg md:col-span-2 hover:bg-green-600">
            Add Diet Plan
          </button>
        </form>

        {/* 📋 EXISTING DIET PLANS LIST */}
        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <Link
              to={`/diet-plans/${plan.id}`}
              key={plan.id}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{plan.title}</h2>
              <p className="text-gray-500 mt-2">{plan.description}</p>
              <div className="mt-4 flex justify-between text-sm">
                <span>🔥 {plan.daily_calories} kcal</span>
                <span>📅 {plan.duration} days</span>
              </div>
              <span className="text-blue-600 mt-3 inline-block">View Details →</span>
            </Link>
          ))}
        </div>

        {/* 🥗 RECOMMENDED DIET PLANS */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Recommended Diet Plans 🍏</h2>

          {/* Recommendation Form */}
          <div className="bg-white p-6 rounded-2xl shadow mb-6">
            <div className="grid md:grid-cols-3 gap-4">
              <select
                value={recForm.goal}
                onChange={(e) => setRecForm({ ...recForm, goal: e.target.value })}
                className="p-3 border rounded-lg"
              >
                <option value="weight_loss">Weight Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="maintenance">Maintenance</option>
              </select>

              <input
                type="number"
                value={recForm.calories}
                onChange={(e) => setRecForm({ ...recForm, calories: e.target.value })}
                placeholder="Calories"
                className="p-3 border rounded-lg"
              />

              <select
                value={recForm.activity_level}
                onChange={(e) => setRecForm({ ...recForm, activity_level: e.target.value })}
                className="p-3 border rounded-lg"
              >
                <option value="low">Low Activity</option>
                <option value="moderate">Moderate</option>
                <option value="high">High Activity</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleRecommend}
              className="mt-4 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
            >
              Get Recommended Plan
            </button>
          </div>

          {/* Recommended Plan Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            {recommendedPlans.map((plan, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg mb-2">{plan.meal}</h3>
                <ul className="list-disc ml-5">
                  {plan.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}