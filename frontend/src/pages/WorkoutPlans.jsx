import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Link } from "react-router-dom";

export default function WorkoutPlans() {
  const [plans, setPlans] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    scheduled_date: "",
  });

  const token = localStorage.getItem("token");

  // ✅ DATE FORMAT (NO TIMEZONE BUG)
  const formatLocalDate = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  // ✅ FETCH
  const fetchPlans = async () => {
    const res = await api.get("/workout-plans/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setPlans(res.data);
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  // ✅ CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(
        `/workout-plans/${editingId}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingId(null);
    } else {
      await api.post(
        "/workout-plans/",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }

    setForm({ title: "", description: "", scheduled_date: "" });
    fetchPlans();
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    await api.delete(`/workout-plans/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchPlans();
  };

  // ✅ EDIT
  const handleEdit = (p) => {
    setForm({
      title: p.title,
      description: p.description,
      scheduled_date: p.scheduled_date,
    });
    setEditingId(p.id);
  };

  // ✅ FILTER SELECTED DATE
  const selectedDateStr = formatLocalDate(selectedDate);

  const plansForDate = plans.filter(
    (p) => p.scheduled_date === selectedDateStr
  );

  // ✅ UPCOMING (sorted future plans)
  const todayStr = formatLocalDate(new Date());

  const upcomingPlans = plans
    .filter((p) => p.scheduled_date >= todayStr)
    .sort((a, b) => a.scheduled_date.localeCompare(b.scheduled_date));

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar showBack={true} />
    <div className="mt-5 mx-4">
      <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>
      <div className="max-w-7xl mx-auto p-6 pt-4  grid md:grid-cols-3 gap-6">

        {/* 📅 CALENDAR */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <Calendar
            value={selectedDate}
            onChange={setSelectedDate}

            // 🔵 DOT INDICATOR
            tileContent={({ date, view }) => {
              if (view === "month") {
                const dateStr = formatLocalDate(date);
                const hasPlan = plans.some(
                  (p) => p.scheduled_date === dateStr
                );

                return hasPlan ? (
                  <div className="flex justify-center mt-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                ) : null;
              }
            }}
          />
        </div>

        {/* 📋 SELECTED DAY WORKOUTS */}
        <div className="bg-white p-6 rounded-2xl shadow space-y-4">
          <h1 className="text-xl font-bold">
            Workouts on {selectedDateStr}
          </h1>

          {plansForDate.length === 0 ? (
            <p className="text-gray-500">
              No workouts for this date
            </p>
          ) : (
            plansForDate.map((p) => (
              <div
                key={p.id}
                className="p-3 border rounded-lg shadow-sm"
              >
                <h2 className="font-semibold">{p.title}</h2>
                <p className="text-gray-600">{p.description}</p>

                <div className="flex justify-between mt-3 text-sm">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-blue-600"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600"
                  >
                    ❌ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 📅 UPCOMING + FORM */}
        <div className="space-y-6">

          {/* UPCOMING */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-bold mb-3">
              Upcoming Workouts 📅
            </h2>

            {upcomingPlans.length === 0 ? (
              <p className="text-gray-500">No upcoming plans</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {upcomingPlans.map((p) => (
                  <div
                    key={p.id}
                    className="text-sm border-b pb-2"
                  >
                    <p className="font-medium">{p.title}</p>
                    <p className="text-gray-500">
                      {p.scheduled_date}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* FORM */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-bold mb-3">
              {editingId ? "Edit Plan ✏️" : "Add Plan ➕"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Title"
                className="w-full p-2 border rounded"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Description"
                className="w-full p-2 border rounded"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
              />

              <input
                type="date"
                className="w-full p-2 border rounded"
                value={form.scheduled_date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    scheduled_date: e.target.value,
                  })
                }
                required
              />

              <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                {editingId ? "Update Plan" : "Add Plan"}
              </button>
            </form>
          </div>

        </div>
      </div></div>
    </div>
  );
}