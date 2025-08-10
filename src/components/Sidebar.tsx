import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

const Sidebar: React.FC = () => {
  const { isDark } = useTheme();

  const navItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: "📊",
      description: "Overview & Statistics",
    },
    {
      path: "/employees",
      label: "Employee Directory",
      icon: "👥",
      description: "Manage Employees",
    },
    {
      path: "/leave-requests",
      label: "Leave Requests",
      icon: "📅",
      description: "Leave Management",
    },
    {
      path: "/profile",
      label: "Profile",
      icon: "👤",
      description: "User Settings",
    },
  ];

  return (
    <div
      className={`w-64 ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg flex flex-col`}
    >
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center">
          <span className="text-2xl mr-2">🏢</span>
          <div>
            <h2
              className={`text-xl font-bold ${
                isDark ? "text-white" : "text-gray-800"
              }`}
            >
              Caspr
            </h2>
            <p
              className={`text-xs ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              HRMS Platform
            </p>
          </div>
        </div>
      </div>

      <nav className="mt-6 flex-1">
        <div className="px-4">
          <p
            className={`text-xs font-semibold uppercase tracking-wide ${
              isDark ? "text-gray-400" : "text-gray-500"
            } mb-4`}
          >
            Navigation
          </p>
        </div>

        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? isDark
                    ? "bg-indigo-900 text-indigo-100 border-r-4 border-indigo-500"
                    : "bg-indigo-50 text-indigo-700 border-r-4 border-indigo-500"
                  : isDark
                  ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <span className="text-lg mr-3">{item.icon}</span>
            <div className="flex-1">
              <div>{item.label}</div>
              <div
                className={`text-xs ${
                  isDark ? "text-gray-500" : "text-gray-400"
                }`}
              >
                {item.description}
              </div>
            </div>
          </NavLink>
        ))}
      </nav>

      <div
        className={`p-4 border-t ${
          isDark ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <div
          className={`text-xs ${
            isDark ? "text-gray-400" : "text-gray-500"
          } text-center`}
        >
          <p>© 2025 Caspr HRMS</p>
          <p>Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
