import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";

export default function DietPlanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [plan, setPlan] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    goal_type: "",
    daily_calories: "",
    duration: ""
  });

  useEffect(() => {
    fetchPlan();
  }, []);

  const fetchPlan = async () => {
    const res = await api.get(`/diet-plans/${id}`);
    setPlan(res.data);

    // prefill form for edit
    setForm({
      title: res.data.title,
      description: res.data.description,
      goal_type: res.data.goal_type,
      daily_calories: res.data.daily_calories,
      duration: res.data.duration
    });
  };

  // ✅ ASSIGN
  const assignPlan = async () => {
    await api.post(`/diet-plans/assign/${id}`);
    alert("Plan assigned ✅");
  };

  // ✏️ UPDATE
  const updatePlan = async (e) => {
    e.preventDefault();

    await api.put(`/diet-plans/${id}`, form);

    alert("Updated successfully ✅");
    setEditMode(false);
    fetchPlan();
  };

  // 🗑️ DELETE
  const deletePlan = async () => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    await api.delete(`/diet-plans/${id}`);

    alert("Deleted successfully ❌");
    navigate("/diet-plans");
  };

  if (!plan) return <p className="p-6">Loading...</p>;

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-3xl mx-auto space-y-6">
         <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>

        {/* 🔹 TITLE */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">
            {editMode ? "✏️ Edit Diet Plan" : plan.title}
          </h1>

          {!editMode && (
            <div className="space-x-2">
              <button
                onClick={() => setEditMode(true)}
                className="bg-yellow-400 px-4 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={deletePlan}
                className="bg-red-500 text-white px-4 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        {/* ✏️ EDIT FORM */}
        {editMode ? (
          <form
            onSubmit={updatePlan}
            className="bg-white p-6 rounded-2xl shadow space-y-4"
          >
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              className="w-full p-2 border rounded"
            />

            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full p-2 border rounded"
            />

            <select
              value={form.goal_type}
              onChange={(e) =>
                setForm({ ...form, goal_type: e.target.value })
              }
              className="w-full p-2 border rounded"
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Maintenance</option>
            </select>

            <input
              value={form.daily_calories}
              onChange={(e) =>
                setForm({ ...form, daily_calories: e.target.value })
              }
              className="w-full p-2 border rounded"
            />

            <input
              value={form.duration}
              onChange={(e) =>
                setForm({ ...form, duration: e.target.value })
              }
              className="w-full p-2 border rounded"
            />

            <div className="flex gap-3">
              <button className="bg-blue-500 text-white px-4 py-2 rounded">
                Save
              </button>

              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="bg-gray-400 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* 📄 VIEW MODE */}
            <p className="text-gray-600">{plan.description}</p>

            <div className="space-y-2">
              <p>🎯 Goal: {plan.goal_type}</p>
              <p>🔥 Calories: {plan.daily_calories}</p>
              <p>📅 Duration: {plan.duration} days</p>
            </div>

            <button
              onClick={assignPlan}
              className="bg-green-500 text-white px-6 py-2 rounded-lg"
            >
              Assign Plan
            </button>
          </>
        )}

      </div>
    </div>
  );
}