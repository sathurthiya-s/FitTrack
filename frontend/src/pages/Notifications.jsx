import { useEffect, useState } from "react";
import api from "../api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const token = localStorage.getItem("token");

  const fetchNotifications = async () => {
    const res = await api.get("/notifications", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotifications(res.data);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    await api.put(
      `/notifications/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchNotifications();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">🔔 Notifications</h1>

      <div className="space-y-4">
        {notifications.length === 0 && (
          <p className="text-gray-500">No notifications</p>
        )}
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-xl shadow ${
              n.is_read ? "bg-gray-200" : "bg-white"
            }`}
          >
            <h2 className="font-semibold">{n.title}</h2>
            <p className="text-sm text-gray-600">{n.message}</p>

            {!n.is_read && (
              <button
                onClick={() => markRead(n.id)}
                className="text-blue-500 text-sm mt-2 hover:underline"
              >
                Mark as read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}