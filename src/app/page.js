"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* Realistic Traffic Data */
const trafficData = [
  { time: "6AM", speed: 60, cars: 120 },
  { time: "9AM", speed: 40, cars: 300 },
  { time: "12PM", speed: 55, cars: 220 },
  { time: "3PM", speed: 50, cars: 260 },
  { time: "6PM", speed: 35, cars: 400 },
  { time: "9PM", speed: 65, cars: 150 },
];

const vehicleData = [
  { name: "Cars", value: 500 },
  { name: "Trucks", value: 200 },
  { name: "Bikes", value: 150 },
  { name: "Buses", value: 100 },
];

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444"];

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`bg-gray-900 text-white w-64 p-4 space-y-4 
        fixed md:relative z-50 h-full transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Header with Close Button */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Dashboard</h2>
          <button className="md:hidden text-xl" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="space-y-2">
          <SidebarItem name="Overview" />
          <SidebarItem name="Traffic" />
          <SidebarItem name="Reports" />
          <SidebarItem name="Analytics" />
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="bg-gray-800 text-white flex items-center justify-between p-4">
          <button className="md:hidden text-xl" onClick={() => setOpen(true)}>
            ☰
          </button>
          <h1 className="font-semibold">SR 520 Bridge Traffic</h1>
          <div className="text-sm">Admin</div>
        </header>

        {/* Content */}
        <main className="p-4 overflow-y-auto">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {/* Avg Speed */}
            <div className="bg-white p-4 rounded-xl shadow text-center">
              <p className="text-gray-500">Average Speed</p>
              <h2 className="text-4xl font-bold text-blue-600">46.78 mph</h2>
              <p className="text-sm text-gray-400">Updated live</p>
            </div>

            {/* Speed Trend */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold mb-2">Speed Trend</h2>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={trafficData}>
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="speed" stroke="#3b82f6" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Heat Blocks */}
            <div className="grid grid-cols-3 gap-2">
              {trafficData.map((item, i) => (
                <div
                  key={i}
                  className="rounded h-16 flex items-center justify-center text-white text-sm"
                  style={{
                    background:
                      item.cars > 300
                        ? "#ef4444"
                        : item.cars > 200
                          ? "#f59e0b"
                          : "#22c55e",
                  }}
                >
                  {item.cars}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <Card title="Total Cars" value="146,060" />
            <Card title="Active Cars" value="40,360" />
            <Card title="Peak Hour" value="6PM" />
            <Card title="Incidents" value="12" />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Traffic Volume */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold mb-2">Traffic Volume</h2>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={trafficData}>
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="cars" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Vehicle Distribution */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold mb-2">Vehicle Distribution</h2>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={vehicleData} dataKey="value">
                    {vehicleData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Speed vs Traffic */}
            <div className="bg-white p-4 rounded-xl shadow">
              <h2 className="font-semibold mb-2">Speed vs Traffic</h2>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={trafficData}>
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="speed" stroke="#ef4444" />
                  <Line dataKey="cars" stroke="#10b981" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* Components */

function SidebarItem({ name }) {
  return (
    <div className="hover:bg-gray-700 p-2 rounded cursor-pointer">{name}</div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}
