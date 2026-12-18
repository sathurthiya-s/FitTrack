import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

export default function ProgressComparison() {
  const [weekly, setWeekly] = useState({});
  const [monthly, setMonthly] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const w = await api.get("/workouts/progress/weekly", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const m = await api.get("/workouts/progress/monthly", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setWeekly(w.data);
    setMonthly(m.data);
  };

  const chartData = [
    {
      name: "Weekly",
      Workouts: weekly.total_workouts || 0,
      Calories: weekly.total_calories || 0,
      Duration: weekly.total_duration || 0,
    },
    {
      name: "Monthly",
      Workouts: monthly.total_workouts || 0,
      Calories: monthly.total_calories || 0,
      Duration: monthly.total_duration || 0,
    },
  ];

  const trendUp = monthly.total_workouts > weekly.total_workouts;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showBack={true} />

      <div className="p-6 max-w-7xl mx-auto">
        <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Progress Comparison 📊
        </h1>

        {/* SUMMARY CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-r from-blue-500 to-blue-400 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition">
            <h2 className="text-sm font-medium uppercase">Weekly Workouts</h2>
            <p className="text-3xl font-bold mt-2">{weekly.total_workouts || 0}</p>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-400 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition">
            <h2 className="text-sm font-medium uppercase">Monthly Workouts</h2>
            <p className="text-3xl font-bold mt-2">{monthly.total_workouts || 0}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium text-gray-500 uppercase">
                Trend
              </h2>
              <p className="text-2xl font-bold text-gray-800 flex items-center mt-1">
                {trendUp ? "Improving" : "Needs Focus"}{" "}
                {trendUp ? (
                  <ArrowUpIcon className="w-5 h-5 ml-2 text-green-500" />
                ) : (
                  <ArrowDownIcon className="w-5 h-5 ml-2 text-red-500" />
                )}
              </p>
            </div>
          </div>
        </div>

        {/* CHART */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-10">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Performance Comparison
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, bottom: 20 }}>
              <XAxis dataKey="name" tick={{ fill: "#4B5563", fontWeight: 500 }} />
              <YAxis tick={{ fill: "#4B5563", fontWeight: 500 }} />
              <Tooltip />
              <Bar dataKey="Workouts" fill="#3B82F6" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="Workouts" position="top" />
              </Bar>
              <Bar dataKey="Calories" fill="#10B981" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="Calories" position="top" />
              </Bar>
              <Bar dataKey="Duration" fill="#F59E0B" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="Duration" position="top" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* INSIGHTS */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Insights 🧠</h2>
          <p className="text-gray-600 text-md">
            {trendUp
              ? "🔥 You're improving! Keep it up and aim for even better consistency!"
              : "⚡ Try to stay consistent this week and increase your weekly workouts."}
          </p>
        </div>
      </div>
    </div>
  );
}