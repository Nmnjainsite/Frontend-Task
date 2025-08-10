import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

const Sidebar: React.FC = () => {
  const { isDark } = useTheme();
  const location = useLocation();

  const navItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
          />
        </svg>
      ),
      description: "Overview & Analytics",
    },
    {
      path: "/employees",
      label: "Employees",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
          />
        </svg>
      ),
      description: "Employee Directory",
    },
    {
      path: "/leave-requests",
      label: "Leave Requests",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      description: "Manage Requests",
    },
    {
      path: "/profile",
      label: "Profile",
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      description: "Account Settings",
    },
  ];

  return (
    <>
      <div
        className={`hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col ${
          isDark ? "bg-gray-800" : "bg-white"
        } border-r ${
          isDark ? "border-gray-700" : "border-gray-200"
        } shadow-lg z-50`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          <div
            className={`flex items-center h-16 flex-shrink-0 px-6 ${
              isDark ? "bg-gray-900" : "bg-indigo-600"
            }`}
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div
                  className={`h-10 w-10 rounded-lg ${
                    isDark ? "bg-indigo-500" : "bg-white"
                  } flex items-center justify-center`}
                >
                  <span
                    className={`text-xl font-bold ${
                      isDark ? "text-white" : "text-indigo-600"
                    }`}
                  >
                    C
                  </span>
                </div>
              </div>
              <div className="ml-3">
                <h1
                  className={`text-xl font-bold ${
                    isDark ? "text-white" : "text-white"
                  }`}
                >
                  Caspr
                </h1>
                <p
                  className={`text-xs ${
                    isDark ? "text-gray-300" : "text-indigo-100"
                  }`}
                >
                  HRMS Platform
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            <div
              className={`text-xs font-semibold uppercase tracking-wide ${
                isDark ? "text-gray-400" : "text-gray-500"
              } px-3 mb-4`}
            >
              Navigation
            </div>

            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? "bg-indigo-900 text-indigo-100 shadow-lg"
                        : "bg-indigo-100 text-indigo-700 shadow-md"
                      : isDark
                      ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 ${
                      isActive
                        ? isDark
                          ? "text-indigo-300"
                          : "text-indigo-500"
                        : ""
                    }`}
                  >
                    {item.icon}
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center justify-between">
                      <span>{item.label}</span>
                      {isActive && (
                        <div
                          className={`w-2 h-2 rounded-full ${
                            isDark ? "bg-indigo-400" : "bg-indigo-500"
                          }`}
                        />
                      )}
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        isActive
                          ? isDark
                            ? "text-indigo-200"
                            : "text-indigo-600"
                          : isDark
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >
                      {item.description}
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </nav>

          <div
            className={`flex-shrink-0 p-4 border-t ${
              isDark ? "border-gray-700" : "border-gray-200"
            }`}
          >
            <div
              className={`${
                isDark ? "bg-gray-700" : "bg-gray-50"
              } rounded-lg p-4`}
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
                    <span className="text-sm font-medium text-white">HR</span>
                  </div>
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    HR Team
                  </p>
                  <p
                    className={`text-xs ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    } truncate`}
                  >
                    Online
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
