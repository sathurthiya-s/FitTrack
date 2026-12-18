import { Link, useNavigate } from "react-router-dom";
import NotificationBell from "../components/NotificationBell";

export default function Navbar({ showBack }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/"); // redirect to login or home page
  };

  return (
    <nav className="bg-white shadow-md p-6 flex justify-between items-center">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        <span className="font-bold text-xl text-gray-800">FitTrack 💪</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
         <NotificationBell />
   <Link
  to="/subscriptions"
  className="px-4 py-2 rounded-xl font-medium bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2"
>
  💎 Subscriptions
</Link>

  <Link
    to="/google-fit"
    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
  >
    Google Fit
  </Link>

  <button
    onClick={() => {
      localStorage.clear();
      window.location.href = "/login";
    }}
    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
  >
    Logout
  </button>

</div>
    </nav>
  );
}