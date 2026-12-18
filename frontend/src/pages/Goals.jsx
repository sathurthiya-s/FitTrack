import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Goals() {
  // ✅ HOOKS AND STATE MUST BE OUTSIDE RETURN
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({
    goal_type: "Weight Loss",
    target_value: "",
    deadline: "",
  });

  const [progressInputs, setProgressInputs] = useState({}); // for updating progress

  const token = localStorage.getItem("token");

  // FETCH GOALS
  const fetchGoals = async () => {
    const res = await api.get("/goals", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setGoals(res.data);
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  // ADD NEW GOAL
  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/goals", form, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setForm({ goal_type: "Weight Loss", target_value: "", deadline: "" });
    fetchGoals();
  };

  // UPDATE GOAL PROGRESS
  const updateProgress = async (g) => {
    const value = progressInputs[g.id];

    if (!value && value !== 0) {
      alert("Enter progress value");
      return;
    }

    await api.put(
      `/goals/${g.id}`,
      {
        goal_type: g.goal_type,
        target_value: g.target_value,
        current_value: Number(value),
        deadline: g.deadline,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    fetchGoals();
    setProgressInputs({ ...progressInputs, [g.id]: "" });
  };

  return (
    <div>
      {/* NAVBAR */}
      <Navbar showBack={true} /> {/* shows back to dashboard button */}

      <div className="min-h-screen bg-gray-100 p-6">
        <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>
        <h1 className="text-3xl font-bold mb-6">🎯 Fitness Goals</h1>

        {/* FORM */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
            <select
              value={form.goal_type}
              onChange={(e) =>
                setForm({ ...form, goal_type: e.target.value })
              }
              className="p-3 border rounded"
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Steps</option>
            </select>

            <input
              type="number"
              placeholder="Target"
              value={form.target_value}
              className="p-3 border rounded"
              onChange={(e) =>
                setForm({ ...form, target_value: e.target.value })
              }
            />

            <input
              type="date"
              value={form.deadline}
              className="p-3 border rounded"
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            />

            <button className="bg-purple-600 text-white p-3 rounded col-span-3 hover:bg-purple-700 transition">
              Add Goal
            </button>
          </form>
        </div>

        {/* GOALS LIST */}
        <div className="grid md:grid-cols-2 gap-6">
          {goals.map((g) => {
            const progress = g.target_value
              ? Math.min((g.current_value / g.target_value) * 100, 100)
              : 0;

            const isCompleted = g.current_value >= g.target_value;

            return (
              <div
                key={g.id}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
              >
                <h2 className="font-bold text-lg">{g.goal_type}</h2>

                <p className="text-sm text-gray-500">Target: {g.target_value}</p>

                {/* PROGRESS BAR */}
                <div className="w-full bg-gray-200 h-3 rounded mt-3">
                  <div
                    className="bg-purple-600 h-3 rounded transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <p className="text-sm mt-2">
                  Progress: {g.current_value} / {g.target_value}
                </p>

                {isCompleted && (
                  <p className="text-green-600 font-semibold mt-1">
                    ✅ Goal Completed!
                  </p>
                )}

                {/* UPDATE PROGRESS */}
                <div className="flex gap-2 mt-3">
                  <input
                    type="number"
                    placeholder="Update progress"
                    value={progressInputs[g.id] || ""}
                    className="p-2 border rounded w-full"
                    onChange={(e) =>
                      setProgressInputs({
                        ...progressInputs,
                        [g.id]: e.target.value,
                      })
                    }
                  />

                  <button
                    onClick={() => updateProgress(g)}
                    className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
                  >
                    Update
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}