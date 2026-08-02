import { dashboardData } from "@/data/dummyData";

export default function RecommendationCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">
        🤖 AI Recommendation
      </h2>

      <p>{dashboardData.recommendation}</p>

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        Investigate
      </button>
    </div>
  );
}