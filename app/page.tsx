import { supabase } from "@/lib/supabase/client";

export default async function DashboardPage() {
  const { data: stores, error } = await supabase
    .from("stores")
    .select("*");

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        AI Revenue Recovery Dashboard
      </h1>

      <h2 className="text-xl font-semibold mb-4">
        Stores
      </h2>

      {error && (
        <p className="text-red-500">
          Error loading stores.
        </p>
      )}

      <ul className="space-y-2">
        {stores?.map((store) => (
          <li
            key={store.id}
            className="border rounded-lg p-4"
          >
            <strong>{store.store_name}</strong>
            <br />
            Platform: {store.platform}
          </li>
        ))}
      </ul>
    </main>
  );
}