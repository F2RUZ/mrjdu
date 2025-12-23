// src/components/Sidebar.jsx
import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
  FaTachometerAlt,
  FaUsers,
  FaFileAlt,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";

export default function Sidebar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const links = [
    { to: "/", label: "Dashboard", icon: <FaTachometerAlt /> },
    { to: "/users", label: "Users", icon: <FaUsers /> },
    { to: "/articles", label: "Articles", icon: <FaFileAlt /> },
    { to: "/ip-analysis", label: "IP Analysis", icon: <FaChartPie /> },
    { to: "/settings", label: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-gray-800 p-4 flex flex-col min-h-screen transition-all duration-300`}
    >
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="text-white text-xl mb-6 self-end hover:text-gray-400"
        title="Toggle Sidebar"
      >
        <FaBars />
      </button>

      {/* Title */}
      {!collapsed && (
        <h2 className="text-xl font-bold mb-6 text-white">Admin Panel</h2>
      )}

      {/* Navigation Links */}
      <nav className="flex flex-col space-y-2 flex-1">
        {links.map((link, index) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={index}
              to={link.to}
              className={`flex items-center gap-2 p-2 rounded transition-all duration-150 ${
                isActive
                  ? "bg-gray-700 font-bold text-white"
                  : "hover:bg-gray-700 text-gray-300"
              }`}
            >
              {link.icon}
              {!collapsed && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className={`mt-auto flex items-center gap-2 p-2 rounded bg-red-700 hover:bg-red-600 text-white transition-all duration-150 ${
          collapsed ? "justify-center" : ""
        }`}
      >
        <FaSignOutAlt />
        {!collapsed && <span>Logout</span>}
      </button>
    </aside>
  );
}
