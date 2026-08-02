import RevenueCard from "../cards/RevenueCard";
import OrdersCard from "../cards/OrdersCard";
import CustomersCard from "../cards/CustomersCard";
import ConversionCard from "../cards/ConversionCard";

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <RevenueCard />
      <OrdersCard />
      <CustomersCard />
      <ConversionCard />
    </div>
  );
}