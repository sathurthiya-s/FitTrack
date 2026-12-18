import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar"; // ✅ Make sure Navbar is imported
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";

export default function Reports() {
  const [weekly, setWeekly] = useState({});
  const [monthly, setMonthly] = useState({});
  const [chartData, setChartData] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    const w = await api.get("/reports/weekly", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const m = await api.get("/reports/monthly", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const c = await api.get("/reports/calories", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setWeekly(w.data);
    setMonthly(m.data);

    const formatted = Object.keys(c.data).map((date) => ({
      date,
      calories: c.data[date],
    }));

    setChartData(formatted);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      {/* NAVBAR */}
      <Navbar showBack={true} /> {/* Back button navigates to dashboard (Workouts) */}

      {/* PAGE CONTENT */}
      <div className="p-6">
        <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>
        <h1 className="text-3xl font-bold mb-6">📊 Analytics Dashboard</h1>

        {/* SUMMARY CARDS */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Weekly Workouts</h2>
            <p className="text-2xl font-bold">{weekly.total_workouts || 0}</p>
            <p className="text-sm text-gray-500">
              Calories: {weekly.total_calories || 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Monthly Workouts</h2>
            <p className="text-2xl font-bold">{monthly.total_workouts || 0}</p>
            <p className="text-sm text-gray-500">
              Calories: {monthly.total_calories || 0}
            </p>
          </div>
        </div>

        {/* CALORIES CHART */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">Calories Burn Trend 🔥</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="calories" stroke="#4f46e5" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}