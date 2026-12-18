import { useState } from "react";
import axios from "../api"; // your axios instance
import { Card } from "@mui/material"; // Using Material UI for professional look

export default function DietRecommendations() {
  const [form, setForm] = useState({
    goal: "weight_loss",
    calories: 2000,
    activity_level: "moderate",
  });

  const [dietPlans, setDietPlans] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post("/api/diet-recommendation", form);
      setDietPlans(res.data.diet_plans);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Recommended Diet Plans 🍏</h2>

      <div className="flex gap-4 mb-6">
        <select name="goal" value={form.goal} onChange={handleChange} className="border p-2 rounded">
          <option value="weight_loss">Weight Loss</option>
          <option value="muscle_gain">Muscle Gain</option>
          <option value="maintenance">Maintenance</option>
        </select>

        <input
          type="number"
          name="calories"
          value={form.calories}
          onChange={handleChange}
          placeholder="Calories"
          className="border p-2 rounded"
        />

        <select name="activity_level" value={form.activity_level} onChange={handleChange} className="border p-2 rounded">
          <option value="low">Low</option>
          <option value="moderate">Moderate</option>
          <option value="high">High</option>
        </select>

        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Get Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dietPlans.map((plan, idx) => (
          <Card key={idx} className="p-4 shadow-lg border rounded-lg">
            <h3 className="font-semibold text-lg mb-2">{plan.meal}</h3>
            <ul className="list-disc ml-5">
              {plan.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}