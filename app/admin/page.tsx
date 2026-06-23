"use client";
import { useState } from "react";
import { Users, Flag, Shield, MessageSquare, AlertTriangle } from "lucide-react";

export default function AdminPage() {
  const [tab, setTab] = useState("users");

  const tabClass = (t: string) =>
    `px-4 py-2 text-sm font-medium rounded-lg transition-colors ${tab === t ? "bg-[#1B3A2D] text-[#F5F0E8]" : "text-[#6B5740] hover:bg-[#F5F0E8]"}`;

  return (
    <main className="min-h-screen bg-[#F5F0E8] p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-[4px] text-[#1B3A2D]">HAVEN</h1>
            <p className="text-[#6B5740] text-xs tracking-widest mt-1">ADMIN PANEL</p>
          </div>
          <div className="flex items-center gap-2 bg-white border border-[#D8CFC4] rounded-lg px-3 py-2">
            <Shield size={14} className="text-[#2D5A3D]" />
            <span className="text-[#1B3A2D] text-xs font-medium">Full Access</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total Users", value: 0, icon: Users },
            { label: "Flagged", value: 0, icon: Flag },
            { label: "Unverified", value: 0, icon: AlertTriangle },
            { label: "Reports", value: 0, icon: MessageSquare },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-white border border-[#D8CFC4] rounded-xl p-4">
              <Icon size={16} className="text-[#2D5A3D] mb-2" />
              <p className="text-2xl font-bold text-[#1B3A2D]">{value}</p>
              <p className="text-[#6B5740] text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button className={tabClass("users")} onClick={() => setTab("users")}>Users</button>
          <button className={tabClass("reports")} onClick={() => setTab("reports")}>Reports</button>
        </div>

        {/* Empty States */}
        <div className="bg-white border border-[#D8CFC4] rounded-2xl flex flex-col items-center justify-center py-16">
          {tab === "users" ? (
            <>
              <Users size={32} className="text-[#D8CFC4] mb-3" />
              <p className="text-[#1B3A2D] font-medium text-sm">No users yet</p>
              <p className="text-[#B0A090] text-xs mt-1">Users will appear here once Haven launches.</p>
            </>
          ) : (
            <>
              <MessageSquare size={32} className="text-[#D8CFC4] mb-3" />
              <p className="text-[#1B3A2D] font-medium text-sm">No reports yet</p>
              <p className="text-[#B0A090] text-xs mt-1">Flagged content will appear here.</p>
            </>
          )}
        </div>

        <div className="mt-6 text-center">
          <a href="/login" className="text-[#B0A090] text-xs hover:text-[#1B3A2D]">Back to app</a>
        </div>
      </div>
    </main>
  );
}
