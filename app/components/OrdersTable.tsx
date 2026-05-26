import { Mail, MessageSquare, MoreVertical } from "../icons/icon";

function StatusBadge({ status }) {
  if (status === "Paid") {
    return (
      <span className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-800">
        Paid
      </span>
    );
  }

  if (status === "Pending") {
    return (
      <span className="inline-flex rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm font-medium text-zinc-800">
        Pending
      </span>
    );
  }

  return (
    <span className="inline-flex rounded-full bg-rose-500 px-3 py-1 text-sm font-semibold text-white">
      Refunded
    </span>
  );
}

function Avatar({ initials }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-700">
      {initials}
    </div>
  );
}

export default function OrdersTable({ orders }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1100px]">
        
        {/* Header */}
        <div className="grid grid-cols-[2.2fr_2.4fr_1.4fr_1fr_1.2fr_0.5fr_0.5fr_0.5fr] gap-4 border-b border-zinc-200 pb-6 text-lg font-medium text-zinc-500">
          <div>Customer</div>
          <div>Product</div>
          <div>Order Date</div>
          <div>Total</div>
          <div>Status</div>
          <div></div>
          <div></div>
          <div></div>
        </div>

        {/* Rows */}
        <div>
          {orders.map((order, index) => (
            <div
              key={index}
              className="grid grid-cols-[2.2fr_2.4fr_1.4fr_1fr_1.2fr_0.5fr_0.5fr_0.5fr] items-center gap-4 border-b border-zinc-200 py-6"
            >
              {/* Customer */}
              <div className="flex items-center gap-4">
                <Avatar initials={order.initials} />
                <span className="text-[18px] font-medium text-zinc-900">
                  {order.customer}
                </span>
              </div>

              {/* Product */}
              <div className="text-[18px] text-zinc-900">
                {order.product}
              </div>

              {/* Date */}
              <div className="text-[18px] text-zinc-500">
                {order.date}
              </div>

              {/* Total */}
              <div className="text-[18px] font-semibold text-zinc-900">
                {order.total}
              </div>

              {/* Status */}
              <div>
                <StatusBadge status={order.status} />
              </div>

              {/* Actions */}
              <button className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-zinc-100">
                <Mail size={19} strokeWidth={1.8} />
              </button>

              <button className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-zinc-100">
                <MessageSquare size={19} strokeWidth={1.8} />
              </button>

              <button className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-zinc-100">
                <MoreVertical size={19} strokeWidth={1.8} />
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}