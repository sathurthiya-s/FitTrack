import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const res = await api.get("/api/doctors");
    setDoctors(res.data);
  };

  return (
    <div>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <Link
            to="/workouts"
            className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
          >
            ← Dashboard
          </Link>
        <h1 className="text-3xl font-bold mb-6">👨‍⚕️ Doctors</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <Link
              to={`/doctor/${doc.id}`}
              key={doc.id}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-bold">{doc.name}</h2>
              <p className="text-gray-500">{doc.specialization}</p>
              <p>{doc.experience} yrs experience</p>

              <span className="text-green-600">
                {doc.availability_status}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}