import { dashboardData } from "@/data/dummyData";

export default function ProblemsList() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">
        🚨 Problems Detected
      </h2>

      <ul className="space-y-2">
        {dashboardData.problems.map((problem, index) => (
          <li key={index}>• {problem}</li>
        ))}
      </ul>
    </div>
  );
}