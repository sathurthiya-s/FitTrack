import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  // If not logged in → go to login page
  if (!token) {
    return <Navigate to="/" />;
  }

  // If logged in → allow access
  return children;
}