import StatsCards from "@/components/dashboard/StatsCards";
import ProblemsList from "@/components/dashboard/ProblemsList";
import RecommendationCard from "@/components/dashboard/RecommendationCard";

export default function DashboardPage() {
  return (
    <main className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-2">
        AI Revenue Recovery Dashboard
      </h1>

      <p className="text-gray-600 mb-8">
        Monitor your store performance and identify revenue opportunities.
      </p>

      <StatsCards />

      <div className="mt-10">
        <ProblemsList />
      </div>

      <div className="mt-10">
        <RecommendationCard />
      </div>
    </main>
  );
}