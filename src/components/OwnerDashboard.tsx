"use client";

import React, { useState } from "react";
import { VerticalConfig, DemoOrder } from "@/data/verticals";
import { Plus, CheckCircle2, Clock, TrendingUp, Package, X } from "lucide-react";

interface OwnerDashboardProps {
  config: VerticalConfig;
  customBrandName?: string;
}

export default function OwnerDashboard({
  config,
  customBrandName,
}: OwnerDashboardProps) {
  const brandName = customBrandName || config.brandName;
  const [orders, setOrders] = useState<DemoOrder[]>(config.initialOrders);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newCustomer, setNewCustomer] = useState("");
  const [newService, setNewService] = useState(config.catalog[0]?.name || "");
  const [newAmount, setNewAmount] = useState(
    String(config.catalog[0]?.price || 450)
  );

  const totalRevenue = orders.reduce((acc, o) => acc + o.amount, 0);
  const pendingCount = orders.filter((o) => o.status !== "Completed").length;

  const cycleStatus = (id: string) => {
    const flow: DemoOrder["status"][] = [
      "Pending",
      "Confirmed",
      "Completed",
    ];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const next = flow[(flow.indexOf(o.status) + 1) % flow.length];
        return { ...o, status: next };
      })
    );
  };

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer.trim()) return;
    const entry: DemoOrder = {
      id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
      customer: newCustomer.trim(),
      serviceOrItem: newService,
      slotOrChannel: "Walk-in / Manual",
      amount: Number(newAmount) || 0,
      status: "Confirmed",
    };
    setOrders((prev) => [entry, ...prev]);
    setNewCustomer("");
    setShowNewModal(false);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 pt-14 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5 sm:pb-6 min-w-0">
          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Business Owner Operations Portal
            </span>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight mt-1 break-words">
              {brandName} — Live Operations
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Manage incoming bookings/orders, update fulfillment status, and
              log walk-in transactions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            style={{ backgroundColor: config.accentHex }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-xs sm:text-sm font-semibold shadow-xs hover:opacity-95 shrink-0"
          >
            <Plus className="w-4 h-4" />
            {config.mode === "booking" ? "New Booking" : "New Order"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-2xs min-w-0">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Tracked Pipeline Value</span>
              <TrendingUp className="w-4 h-4 shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold mt-2 truncate">
              R {totalRevenue.toLocaleString()}
            </p>
            <p className="text-xs text-emerald-600 mt-1">
              +18.4% vs prior week
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-2xs min-w-0">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Active / Open Items</span>
              <Clock className="w-4 h-4 shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold mt-2">{pendingCount}</p>
            <p className="text-xs text-slate-500 mt-1">
              Requires staff attention
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-2xs min-w-0">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Total Entries Today</span>
              <Package className="w-4 h-4 shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold mt-2">{orders.length}</p>
            <p className="text-xs text-slate-500 mt-1">
              Synced with storefront
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-2xs min-w-0">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Fulfillment Rate</span>
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            </div>
            <p className="text-xl sm:text-2xl font-bold mt-2">96.2%</p>
            <p className="text-xs text-emerald-600 mt-1">On-time SLA target</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden min-w-0">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h2 className="font-bold text-sm sm:text-base">
              {config.mode === "booking"
                ? "Recent Client Bookings"
                : "Recent Customer Orders"}
            </h2>
            <span className="text-xs text-slate-400">
              Tap status pill to advance workflow
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] sm:text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4 sm:px-6">Ref</th>
                  <th className="py-3 px-4 sm:px-6">Client</th>
                  <th className="py-3 px-4 sm:px-6">
                    {config.mode === "booking" ? "Service" : "Items"}
                  </th>
                  <th className="py-3 px-4 sm:px-6">Slot / Channel</th>
                  <th className="py-3 px-4 sm:px-6">Amount</th>
                  <th className="py-3 px-4 sm:px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 sm:px-6 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold whitespace-nowrap">
                      {order.customer}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-slate-600">
                      {order.serviceOrItem}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-500 whitespace-nowrap">
                      {order.slotOrChannel}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold whitespace-nowrap">
                      R {order.amount}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => cycleStatus(order.id)}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          order.status === "Completed"
                            ? "bg-emerald-100 text-emerald-800"
                            : order.status === "Confirmed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {order.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full p-4 sm:p-6 shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-base sm:text-lg">
                {config.mode === "booking"
                  ? "Log New Booking"
                  : "Log New Order"}
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddEntry} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="e.g. Thabo Mokoena"
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                  {config.mode === "booking" ? "Service" : "Order Summary"}
                </label>
                <select
                  value={newService}
                  onChange={(e) => {
                    setNewService(e.target.value);
                    const match = config.catalog.find(
                      (c) => c.name === e.target.value
                    );
                    if (match) setNewAmount(String(match.price));
                  }}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {config.catalog.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} — R{c.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                  Amount (ZAR)
                </label>
                <input
                  type="number"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                style={{ backgroundColor: config.accentHex }}
                className="w-full py-3 rounded-lg text-white font-semibold text-sm hover:opacity-95"
              >
                Save to Operations Log
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}