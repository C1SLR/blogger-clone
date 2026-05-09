"use client";

import { DollarSign, TrendingUp, CreditCard, ArrowUpRight, ArrowDownRight } from "lucide-react";

const transactions = [
  { id: 1, type: "Ad Revenue", amount: "+$420.50", date: "May 08, 2026", status: "Completed" },
  { id: 2, type: "Sponsorship", amount: "+$1,200.00", date: "May 05, 2026", status: "Pending" },
  { id: 3, type: "Affiliate", amount: "+$85.20", date: "May 02, 2026", status: "Completed" },
  { id: 4, type: "Ad Revenue", amount: "+$380.15", date: "Apr 30, 2026", status: "Completed" },
];

export default function EarningsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Earnings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <p className="text-sm text-zinc-500 mb-1">Total Balance</p>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-zinc-900">$2,450.85</p>
            <span className="text-xs font-medium text-green-600 mb-1 flex items-center">
              <ArrowUpRight className="h-3 w-3" /> 15%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <p className="text-sm text-zinc-500 mb-1">This Month</p>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-zinc-900">$1,705.70</p>
            <span className="text-xs font-medium text-green-600 mb-1 flex items-center">
              <ArrowUpRight className="h-3 w-3" /> 24%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <p className="text-sm text-zinc-500 mb-1">Last Month</p>
          <div className="flex items-end gap-2">
            <p className="text-3xl font-bold text-zinc-900">$1,380.15</p>
            <span className="text-xs font-medium text-red-600 mb-1 flex items-center">
              <ArrowDownRight className="h-3 w-3" /> 8%
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <h2 className="font-semibold text-zinc-900">Recent Transactions</h2>
          <button className="text-sm text-[#ff8000] font-semibold hover:underline">View All</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-zinc-50 text-zinc-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3 font-medium">Description</th>
              <th className="px-6 py-3 font-medium">Date</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-zinc-50 transition text-sm">
                <td className="px-6 py-4 font-medium text-zinc-900">{tx.type}</td>
                <td className="px-6 py-4 text-zinc-500">{tx.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                    tx.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-zinc-900">{tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
