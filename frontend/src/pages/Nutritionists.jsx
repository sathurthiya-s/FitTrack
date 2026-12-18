import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Nutritionists() {
  const [list, setList] = useState([]);
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchData();

    // 🔔 AUTO REFRESH (poll notifications every 5 sec)
    const interval = setInterval(() => {
      fetchNotifications();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    const res = await api.get("/nutritionists");
    setList(res.data);
  };

  // 🔔 OPTIONAL: fetch notifications (for background refresh)
  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      console.log("Notifications:", res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const book = async (id) => {
    try {
      const token = localStorage.getItem("token");

      // ✅ BOOK APPOINTMENT
      await api.post(
        `/nutritionists/book/${id}`,
        {
          scheduled_time: date
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // 🔔 CREATE NOTIFICATION (NEW)
      await api.post(
        "/notifications",
        {
          message: `Consultation booked successfully 🧑‍⚕️ on ${date}`
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Booked successfully ✅");

      // 🔔 INSTANT FETCH (NO REFRESH)
      fetchNotifications();

    } catch (err) {
      console.error(err);
      alert("Booking failed ❌");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto space-y-6">
        <Link
          to="/workouts"
          className="bg-gray-100 px-3 py-1 mb-1 rounded-lg hover:bg-gray-200 transition"
        >
          ← Dashboard
        </Link>

        <h1 className="text-3xl font-bold">
          🧑‍⚕️ Nutritionist Consultation
        </h1>

        <input
          type="datetime-local"
          className="border p-2 rounded-lg"
          onChange={(e) => setDate(e.target.value)}
        />

        <div className="grid md:grid-cols-2 gap-6">
          {list.map((n) => (
            <div
              key={n.id}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-bold">{n.name}</h2>
              <p className="text-gray-500">{n.specialization}</p>
              <p>Experience: {n.experience} yrs</p>

              <button
                onClick={() => book(n.id)}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
              >
                Book Consultation
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}