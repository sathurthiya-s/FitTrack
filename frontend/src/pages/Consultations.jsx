import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function ConsultationHistory() {
  const [doctorData, setDoctorData] = useState([]);
  const [nutritionData, setNutritionData] = useState([]);

  useEffect(() => {
    fetchAllHistory();
  }, []);

  const fetchAllHistory = async () => {
    try {
      // 👨‍⚕️ Doctor appointments
      const doctorRes = await api.get("/api/appointments/1");

      // 🧑‍⚕️ Nutritionist consultations
      const nutritionRes = await api.get("/nutritionists/history", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      setDoctorData(doctorRes.data);
      setNutritionData(nutritionRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🟢 Status color
  const getStatusColor = (status) => {
    if (status === "CONFIRMED") return "text-green-600";
    if (status === "CANCELLED") return "text-red-600";
    return "text-yellow-500";
  };

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto">
        <Link
          to="/workouts"
          className="bg-gray-100 px-3 py-1 mb-3 inline-block rounded-lg hover:bg-gray-200 transition"
        >
          ← Dashboard
        </Link>

        <h1 className="text-3xl font-bold mb-6">
          📜 Consultation History
        </h1>

        {/* 👨‍⚕️ Doctor Section */}
        <h2 className="text-xl font-semibold mb-3">👨‍⚕️ Doctor Appointments</h2>

        {doctorData.length === 0 ? (
          <p className="text-gray-500 mb-4">No doctor appointments yet</p>
        ) : (
          doctorData.map((a) => (
            <div
              key={a.id}
              className="bg-white p-5 rounded-2xl shadow mb-4 border-l-4 border-blue-500"
            >
              <p><strong>Doctor ID:</strong> {a.doctor_id}</p>
              <p><strong>Date:</strong> {a.appointment_date}</p>
              <p><strong>Time:</strong> {a.time_slot}</p>
              <p className={getStatusColor(a.status)}>
                <strong>Status:</strong> {a.status}
              </p>
            </div>
          ))
        )}

        {/* 🧑‍⚕️ Nutritionist Section */}
        <h2 className="text-xl font-semibold mt-8 mb-3">
          🧑‍⚕️ Nutritionist Consultations
        </h2>

        {nutritionData.length === 0 ? (
          <p className="text-gray-500">No nutrition consultations yet</p>
        ) : (
          nutritionData.map((c) => (
            <div
              key={c.id}
              className="bg-white p-5 rounded-2xl shadow mb-4 border-l-4 border-green-500"
            >
              <p><strong>Nutritionist ID:</strong> {c.nutritionist_id}</p>
              <p><strong>Time:</strong> {c.scheduled_time}</p>
              <p className={getStatusColor(c.status)}>
                <strong>Status:</strong> {c.status}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}