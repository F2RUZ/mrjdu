// src/pages/Dashboard.jsx
import React from "react";
import Sidebar from "../components/Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import CountUp from "react-countup";

const pieData = [
  { name: "Admins", value: 120 },
  { name: "Superadmins", value: 40 },
  { name: "Users", value: 840 },
];
const pieColors = ["#00C49F", "#FF8042", "#8884d8"];

const barData = [
  { name: "Jan", users: 300, articles: 240 },
  { name: "Feb", users: 500, articles: 139 },
  { name: "Mar", users: 400, articles: 980 },
  { name: "Apr", users: 700, articles: 390 },
  { name: "May", users: 600, articles: 480 },
];

const lineData = [
  { day: "Mon", visits: 1200 },
  { day: "Tue", visits: 1600 },
  { day: "Wed", visits: 900 },
  { day: "Thu", visits: 1700 },
  { day: "Fri", visits: 2200 },
  { day: "Sat", visits: 800 },
  { day: "Sun", visits: 1500 },
];

export default function Dashboard() {
  const stats = [
    { title: "Total Users", value: 1000, color: "bg-blue-600" },
    { title: "Admins", value: 120, color: "bg-green-600" },
    { title: "Articles", value: 456, color: "bg-yellow-500" },
    { title: "Visitors Today", value: 2135, color: "bg-purple-600" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <main className="flex-1 p-6 space-y-10">
        <h1 className="text-3xl font-bold">📊 Dashboard Overview</h1>

        {/* Statistic Cards with CountUp */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`p-5 rounded-xl shadow ${stat.color} text-center`}
            >
              <h2 className="text-lg font-semibold">{stat.title}</h2>
              <p className="text-3xl font-bold mt-2">
                <CountUp end={stat.value} duration={2} separator="," />
              </p>
            </div>
          ))}
        </section>

        {/* Charts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl mb-4 font-semibold">User Roles</h2>
            <PieChart width={300} height={300}>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </div>

          {/* Bar Chart */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl mb-4 font-semibold">
              Monthly User & Article Activity
            </h2>
            <BarChart width={500} height={300} data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#00C49F" />
              <Bar dataKey="articles" fill="#FF8042" />
            </BarChart>
          </div>
        </section>

        {/* Line Chart + Map */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Line Chart */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl mb-4 font-semibold">Daily Visits Trend</h2>
            <LineChart width={500} height={300} data={lineData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <CartesianGrid strokeDasharray="3 3" />
              <Line type="monotone" dataKey="visits" stroke="#8884d8" />
            </LineChart>
          </div>

          {/* Map */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl mb-4 font-semibold">World Map Users</h2>
            <MapContainer
              center={[41.3111, 69.2797]}
              zoom={2}
              scrollWheelZoom={false}
              className="h-80 w-full rounded-md"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              />
            </MapContainer>
          </div>
        </section>
      </main>
    </div>
  );
}
