import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", form);
      alert("Registered successfully ✅");
    } catch {
      alert("Error registering ❌");
    }
  };

  return (
    <AuthLayout title="Create Account 🚀" subtitle="Start your fitness journey">
      <form onSubmit={handleSubmit}>
        <input
          className="w-full p-3 border rounded-lg"
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          className="w-full p-3 border rounded-lg mt-4"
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
          Register
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}