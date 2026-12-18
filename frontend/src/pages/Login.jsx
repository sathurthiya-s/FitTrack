import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate(); // ✅ added

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.access_token);
      alert("Login successful ✅");
      navigate("/dashboard"); // ✅ added
    } catch {
      alert("Invalid credentials ❌");
    }
  };

  return (
    <AuthLayout title="Welcome Back 👋" subtitle="Login to your account">
      <form onSubmit={handleSubmit}>
        <input
          className="w-full p-3 border rounded-lg"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="w-full p-3 border rounded-lg mt-4"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded-lg mt-6 hover:bg-blue-700">
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Register
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}