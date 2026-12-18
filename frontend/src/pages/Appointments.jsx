import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";

export default function Appointments() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const res = await api.get("/api/appointments/1");
    setData(res.data);
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">📜 Appointment History</h1>

        {data.map((a) => (
          <div className="bg-white p-4 rounded-lg shadow mb-3">
            <p>Doctor ID: {a.doctor_id}</p>
            <p>Date: {a.appointment_date}</p>
            <p>Time: {a.time_slot}</p>
            <p>Status: {a.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}