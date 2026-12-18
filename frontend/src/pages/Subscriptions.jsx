import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Subscriptions() {
  const [plans, setPlans] = useState([]);
  const [myPlan, setMyPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPlans();
    fetchMyPlan();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await api.get("/subscriptions");
      setPlans(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMyPlan = async () => {
    try {
      const res = await api.get("/subscriptions/my", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setMyPlan(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const upgrade = async (id) => {
    try {
      setLoading(true);

      await api.post(`/subscriptions/upgrade/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      alert("Upgraded successfully 🚀");
      fetchMyPlan();
    } catch (err) {
      console.error(err);
      alert("Upgrade failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Get current plan name
  const currentPlanName =
    plans.find(p => p.id === myPlan?.subscription_id)?.name || "No Plan";

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto space-y-8">

        {/* 🔙 Back */}
        <Link
          to="/workouts"
          className="bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition inline-block"
        >
          ← Dashboard
        </Link>

        <h1 className="text-3xl font-bold">💎 Subscription Plans</h1>

        {/* 👤 CURRENT PLAN CARD */}
        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-6 rounded-2xl shadow flex justify-between items-center">
          <div>
            <h2 className="text-lg">Your Current Plan</h2>
            <p className="text-2xl font-bold mt-1">
              {currentPlanName}
            </p>
          </div>

          <span className="bg-white text-black px-4 py-1 rounded-full text-sm">
            Active
          </span>
        </div>

        {/* 💳 PLANS */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p) => {
            const isCurrent = myPlan?.subscription_id === p.id;

            return (
              <div
                key={p.id}
                className={`relative p-6 rounded-2xl shadow-lg transition transform hover:-translate-y-1 hover:shadow-2xl
                ${p.name === "Premium" ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white" : ""}
                ${p.name === "Pro" ? "bg-gradient-to-br from-purple-600 to-pink-500 text-white" : ""}
                ${p.name === "Free" ? "bg-white" : ""}
                `}
              >

                {/* 🌟 Badge */}
                {p.name !== "Free" && (
                  <span className="absolute top-3 right-3 text-xs bg-black text-white px-2 py-1 rounded-full">
                    Popular
                  </span>
                )}

                {/* 🏷 Name */}
                <h2 className="text-2xl font-bold">{p.name}</h2>

                {/* 💰 Price */}
                <p className="text-4xl font-extrabold mt-4">
                  ₹{p.price}
                </p>
                <p className="text-sm mt-1 opacity-80">
                  / {p.duration} days
                </p>

                {/* 📋 Features */}
                <p className="mt-4 text-sm opacity-90">
                  {p.features}
                </p>

                {/* 🔘 BUTTON */}
                {isCurrent ? (
                  <button
                    disabled
                    className="mt-6 w-full bg-gray-400 text-white py-2 rounded-lg cursor-not-allowed"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => upgrade(p.id)}
                    disabled={loading}
                    className={`mt-6 w-full py-2 rounded-lg font-semibold transition
                      ${p.name === "Free" ? "bg-gray-800 text-white hover:bg-black" : ""}
                      ${p.name === "Premium" ? "bg-white text-blue-600 hover:bg-gray-200" : ""}
                      ${p.name === "Pro" ? "bg-white text-purple-600 hover:bg-gray-200" : ""}
                    `}
                  >
                    {loading ? "Processing..." : "Upgrade 🚀"}
                  </button>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}