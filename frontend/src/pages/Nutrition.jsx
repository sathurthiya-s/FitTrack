import { useState, useEffect } from "react";
import { addMeal, getSummary } from "../api/meal";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Nutrition() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        meal_type: "Breakfast",
        food_name: "",
        calories: "",
        protein: "",
        carbs: "",
        fats: "",
    });

    const [summary, setSummary] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addMeal(form);
        fetchSummary();
    };

    const fetchSummary = async () => {
        const res = await getSummary();
        setSummary(res.data);
    };

    useEffect(() => {
        fetchSummary();
    }, []);

    return (
        <div className="min-hscreen">
            <Navbar />
            <div className="p-6 max-w-6xl mx-auto">
                <Link
                    to="/workouts"
                    className="bg-gray-100 px-3 py-1 mb-3 rounded-lg hover:bg-gray-200 transition"
                >
                    ← Dashboard
                </Link>

                <h1 className="text-3xl font-bold mb-6">🍽️ Nutrition Tracker</h1>

                {/* Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {["calories", "protein", "carbs", "fats"].map((key) => (
                        <div key={key} className="bg-white shadow rounded-2xl p-4 text-center">
                            <h2 className="text-gray-500 capitalize">{key}</h2>
                            <p className="text-xl font-bold">{summary[key] || 0}</p>
                        </div>
                    ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow space-y-4">

                    <select
                        className="w-full p-2 border rounded"
                        onChange={(e) => setForm({ ...form, meal_type: e.target.value })}
                    >
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Dinner</option>
                        <option>Snacks</option>
                    </select>

                    <input placeholder="Food Name" className="w-full p-2 border rounded"
                        onChange={(e) => setForm({ ...form, food_name: e.target.value })} />

                    <input placeholder="Calories" type="number" className="w-full p-2 border rounded"
                        onChange={(e) => setForm({ ...form, calories: e.target.value })} />

                    <input placeholder="Protein" type="number" className="w-full p-2 border rounded"
                        onChange={(e) => setForm({ ...form, protein: e.target.value })} />

                    <input placeholder="Carbs" type="number" className="w-full p-2 border rounded"
                        onChange={(e) => setForm({ ...form, carbs: e.target.value })} />

                    <input placeholder="Fats" type="number" className="w-full p-2 border rounded"
                        onChange={(e) => setForm({ ...form, fats: e.target.value })} />

                    <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
                        Add Meal
                    </button>
                </form>
            </div></div>
    );
}