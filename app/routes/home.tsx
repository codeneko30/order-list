
import Sidebar from "../components/Sidebar";
import OrdersTable from "../components/OrdersTable";

import { mainNav, operationsNav, bottomNav } from "../data/sidebar";
import { orders } from "../data/orders";
import { Plus } from "../icons/icon";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <div className="flex min-h-screen">

        <Sidebar
          mainNav={mainNav}
          operationsNav={operationsNav}
          bottomNav={bottomNav}
        /> 

        <main className="flex-1 px-6 py-8 sm:px-8 lg:px-12">

          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-5xl font-semibold tracking-tight">
              Recent Orders
            </h2>

            <button className="inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-6 py-4 text-white">
              <Plus size={18} />
              Add Product
            </button>
          </div>

          <OrdersTable orders={orders} />

          <div className="flex items-center justify-center gap-5 py-10 text-zinc-500">
            <button>Previous</button>
            <button className="h-12 w-12 rounded-xl border">1</button>
            <button>2</button>
            <button>3</button>
            <span>...</span>
            <button>10</button>
            <button>Next</button>
          </div>

        </main>
      </div>
    </div>
  );
}