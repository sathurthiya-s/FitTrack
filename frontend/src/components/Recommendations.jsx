import { useEffect, useState } from "react";
import { getRecommendations } from "../api/ai";

export default function Recommendations() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const res = await getRecommendations();
      setData(res.data);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data) return <p className="mt-6 text-gray-500">Loading...</p>;

  return (
    <div className="bg-white shadow rounded-2xl p-6 my-5">

      <h2 className="text-xl font-bold mb-4">
        🤖 Recommended Workouts
      </h2>

      <p className="text-gray-500 mb-4">
        Level: <span className="font-semibold">{data.level}</span>
      </p>

      {/* ✅ ONLY DISPLAY (NO CLICK ACTION) */}
      <div className="grid gap-3">
        {data.suggestions.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-gray-50 border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <p className="font-medium text-gray-800">{item}</p>
            <p className="text-sm text-gray-500">
              AI suggested workout
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}