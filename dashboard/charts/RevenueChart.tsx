import { dashboardData } from "@/data/dummyData";

export default function RevenueCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-gray-500">Revenue</h3>

      <h2 className="text-3xl font-bold">
        {dashboardData.revenue}
      </h2>

      <p className="text-green-600 mt-2">
        +12.5%
      </p>
    </div>
  );
}