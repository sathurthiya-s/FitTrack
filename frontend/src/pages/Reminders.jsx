import { useEffect, useState } from "react";
import { getReminders, createReminder } from "../api/reminder";
import api from "../api"; // ✅ import your api instance
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({
    type: "workout",
    message: "",
    time: ""
  });

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      const res = await getReminders();
      setReminders(res.data);
    } catch (err) {
      console.error("Error fetching reminders", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ✅ 1. Create Reminder
      const res = await createReminder(form);

      // ✅ 2. Get token (adjust if stored differently)
      const token = localStorage.getItem("token");

      // ✅ 3. Create Notification
      await api.post(
        "/notifications",
        {
          message: `Reminder set: ${form.type} at ${form.time} ⏰`,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // ✅ Reset form
      setForm({ type: "workout", message: "", time: "" });

      // ✅ Refresh list
      fetchReminders();

    } catch (err) {
      console.error("Error creating reminder", err);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="p-6 space-y-6">

        <Link
          to="/workouts"
          className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
        >
          ← Dashboard
        </Link>

        <h1 className="text-3xl font-bold">
          🔔 Reminder Settings
        </h1>

        {/* ➕ FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="w-full p-2 border rounded"
          >
            <option value="workout">Workout</option>
            <option value="meal">Meal</option>
            <option value="water">Water</option>
          </select>

          <input
            type="text"
            placeholder="Reminder message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            className="w-full p-2 border rounded"
            required
          />

          <input
            type="time"
            value={form.time}
            onChange={(e) =>
              setForm({ ...form, time: e.target.value })
            }
            className="w-full p-2 border rounded"
            required
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Add Reminder
          </button>
          
        </form>

        {/* 📋 LIST */}
        <div className="grid gap-3">
          {reminders.length > 0 ? (
            reminders.map((r) => (
              <div key={r.id} className="bg-white p-4 rounded-xl shadow">
                <p className="font-semibold capitalize">{r.type}</p>
                <p>{r.message}</p>
                <p className="text-sm text-gray-500">{r.time}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No reminders yet</p>
          )}
        </div>

      </div>
    </div>
  );
}