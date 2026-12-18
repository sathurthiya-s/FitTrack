import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";

export default function DoctorProfile() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetchDoctor();
  }, []);

  const fetchDoctor = async () => {
    const res = await api.get(`/api/doctors/${id}`);
    setDoctor(res.data);
  };

  const book = async () => {
  try {
    const token = localStorage.getItem("token");

    // ✅ 1. Book appointment
    await api.post("/api/appointments", {
      user_id: 1,
      doctor_id: id,
      appointment_date: date,
      time_slot: time
    });

    // 🔔 2. Create notification
    await api.post(
      "/notifications",
      {
        message: `Doctor appointment booked 🧑‍⚕️ on ${date} at ${time}`
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Appointment Booked ✅");

    // 🔥 3. Trigger instant refresh in Navbar (IMPORTANT)
    window.dispatchEvent(new Event("notificationUpdate"));

  } catch (err) {
    console.error(err);
    alert("Booking failed ❌");
  }
};

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-xl mx-auto space-y-6">
        <Link
          to="/doctors"
          className="bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition"
        >
          ← Back to Doctors
        </Link>

        {/* 👨‍⚕️ DOCTOR DETAILS */}
        {doctor && (
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold">{doctor.name}</h2>
            <p className="text-gray-500">{doctor.specialization}</p>
            <p>{doctor.experience} yrs experience</p>
            <p className="text-green-600">{doctor.availability_status}</p>
          </div>
        )}

        {/* 📅 BOOKING */}
        <div className="bg-white p-5 rounded-xl shadow space-y-4">
          <h1 className="text-xl font-bold">📅 Book Appointment</h1>

          <input
            type="date"
            onChange={(e) => setDate(e.target.value)}
            className="border p-3 w-full rounded-lg"
          />

          <input
            type="time"
            onChange={(e) => setTime(e.target.value)}
            className="border p-3 w-full rounded-lg"
          />

          <button
            onClick={book}
            className="bg-blue-600 text-white p-3 rounded-lg w-full hover:bg-blue-700"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}