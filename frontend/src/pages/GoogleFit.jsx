import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function GoogleFit() {
  const [steps, setSteps] = useState(null);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

useEffect(() => {
  const params = new URLSearchParams(location.search);
  const token = params.get("token");

  if (token) {
    localStorage.setItem("google_token", token);
    window.history.replaceState({}, document.title, "/google-fit");
  }
}, [location]);

  const connectGoogle = () => {
    window.location.href = "http://localhost:8000/auth/google";
  };

  const fetchSteps = async () => {
    const token = localStorage.getItem("google_token");

    if (!token) {
      alert("Please connect Google Fit first!");
      return;
    }

    try {
      setLoading(true);

      const res = await api.get("/google/steps", {
        params: { access_token: token }
      });

      setSteps(res.data.steps); // ✅ only steps number

    } catch (err) {
      console.error(err);
      alert("Failed to fetch steps");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="p-6 space-y-6 max-w-4xl mx-auto">

        {/* 🔥 HEADER */}
        <h1 className="text-3xl font-bold text-gray-800">
          🏃 Google Fit Integration
        </h1>

        {/* 🔵 CONNECT CARD */}
        <div className="bg-white p-6 rounded-2xl shadow flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">Connect Google Fit</h2>
            <p className="text-gray-500 text-sm">
              Sync your daily steps & activity automatically
            </p>
          </div>

          <button
            onClick={connectGoogle}
            className="bg-green-500 text-white px-5 py-2 rounded-xl hover:bg-green-600 transition"
          >
            Connect
          </button>
        </div>

        {/* 📊 STEPS CARD */}
        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-8 rounded-2xl shadow text-center">

          <h2 className="text-lg opacity-90">Today's Steps</h2>

          {steps !== null ? (
            <>
              <p className="text-6xl font-bold mt-3">
                {steps.toLocaleString()}
              </p>
              <p className="text-sm mt-2 opacity-80">
                Keep moving 💪
              </p>
            </>
          ) : (
            <button
              onClick={fetchSteps}
              disabled={loading}
              className="mt-4 bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              {loading ? "Fetching..." : "Fetch Steps"}
            </button>
          )}
        </div>

        {/* 💡 EXTRA INFO CARD */}
        {steps !== null && (
          <div className="bg-white p-5 rounded-xl shadow text-center">
            <p className="text-gray-600">
              🎯 Daily Goal: 10,000 steps
            </p>

            <p className="mt-2 font-semibold">
              {steps >= 10000
                ? "🔥 Great job! Goal achieved!"
                : `🚶 ${10000 - steps} steps to go`}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}