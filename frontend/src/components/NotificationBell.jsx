import { useEffect, useState, useRef } from "react";
import api from "../api";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);

  const token = localStorage.getItem("token");

  // Fetch notifications from backend
  const fetchNotifications = async () => {
    const res = await api.get("/notifications", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotifications(res.data);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  // Mark all notifications as read when opening dropdown
  const handleOpenDropdown = async () => {
    setOpen((prev) => !prev);

    if (!open) {
      // Only mark read when opening
      for (const n of notifications) {
        if (!n.is_read) {
          await api.put(
            `/notifications/${n.id}`,
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );
        }
      }
      fetchNotifications(); // Refresh to reduce badge count
    }
  };

  return (
    <div className="relative inline-block">
      {/* 🔔 Bell */}
      <button
        ref={buttonRef}
        onClick={handleOpenDropdown}
        className="relative text-2xl"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {/* 📥 Dropdown */}
      {open && (
        <div
          ref={dropdownRef}
          className="absolute right-0 mt-3 w-80 bg-white shadow-xl rounded-xl p-4 z-[9999]"
        >
          <h2 className="font-semibold mb-3">Notifications</h2>

          {notifications.length === 0 ? (
            <p className="text-sm text-gray-500">No notifications</p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3 rounded-lg text-sm ${
                    n.is_read ? "bg-gray-100" : "bg-purple-100"
                  }`}
                >
                  <p className="font-medium">{n.title}</p>
                  <p className="text-gray-600">{n.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}