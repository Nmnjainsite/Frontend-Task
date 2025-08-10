import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { mockEmployees, mockLeaveRequests } from "../data/mockData";

const Dashboard: React.FC = () => {
  const { isDark } = useTheme();

  const stats = [
    {
      label: "Total Employees",
      value: mockEmployees.length,
      icon: "👥",
      color: "bg-blue-500",
      change: "+2",
      changeType: "increase",
    },
    {
      label: "Active Employees",
      value: mockEmployees.filter((emp) => emp.status === "Active").length,
      icon: "✅",
      color: "bg-green-500",
      change: "+1",
      changeType: "increase",
    },
    {
      label: "Pending Leave Requests",
      value: mockLeaveRequests.filter((req) => req.status === "Pending").length,
      icon: "⏳",
      color: "bg-yellow-500",
      change: "-1",
      changeType: "decrease",
    },
    {
      label: "Departments",
      value: new Set(mockEmployees.map((emp) => emp.department)).size,
      icon: "🏢",
      color: "bg-purple-500",
      change: "0",
      changeType: "neutral",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "New employee John Smith joined Engineering",
      time: "2 hours ago",
      type: "employee",
    },
    {
      id: 2,
      action: "Leave request approved for Sarah Johnson",
      time: "4 hours ago",
      type: "leave",
    },
    {
      id: 3,
      action: "Profile updated by Mike Davis",
      time: "1 day ago",
      type: "profile",
    },
    {
      id: 4,
      action: "New leave request from Emily Chen",
      time: "2 days ago",
      type: "leave",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className={`text-3xl font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            Dashboard Overview
          </h1>
          <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Welcome back! Here's what's happening with your organization.
          </p>
        </div>
        <div
          className={`px-4 py-2 rounded-lg ${
            isDark ? "bg-gray-800" : "bg-white"
          } shadow`}
        >
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${
              isDark ? "bg-gray-800" : "bg-white"
            } rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {stat.label}
                </p>
                <p
                  className={`text-3xl font-bold mt-2 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {stat.value}
                </p>
                <div className="flex items-center mt-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      stat.changeType === "increase"
                        ? "bg-green-100 text-green-800"
                        : stat.changeType === "decrease"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {stat.change} this month
                  </span>
                </div>
              </div>
              <div
                className={`${stat.color} p-4 rounded-full text-white text-2xl`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div
          className={`${
            isDark ? "bg-gray-800" : "bg-white"
          } rounded-xl shadow-lg p-6`}
        >
          <div className="flex items-center justify-between mb-6">
            <h3
              className={`text-xl font-semibold ${
                isDark ? "text-white" : "text-gray-800"
              }`}
            >
              Recent Leave Requests
            </h3>
            <Link
              to="/leave-requests"
              className={`text-sm font-medium ${
                isDark
                  ? "text-indigo-400 hover:text-indigo-300"
                  : "text-indigo-600 hover:text-indigo-500"
              }`}
            >
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {mockLeaveRequests.slice(0, 5).map((request) => (
              <div
                key={request.id}
                className={`p-4 rounded-lg ${
                  isDark ? "bg-gray-700" : "bg-gray-50"
                } hover:shadow-md transition-shadow`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p
                      className={`font-medium ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {request.employee}
                    </p>
                    <p
                      className={`text-sm ${
                        isDark ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {request.leaveType} • {request.startDate} to{" "}
                      {request.endDate}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      request.status === "Approved"
                        ? "bg-green-100 text-green-800"
                        : request.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {request.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`${
            isDark ? "bg-gray-800" : "bg-white"
          } rounded-xl shadow-lg p-6`}
        >
          <h3
            className={`text-xl font-semibold mb-6 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            Recent Activities
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className={`flex items-start space-x-3 p-3 rounded-lg ${
                  isDark ? "bg-gray-700" : "bg-gray-50"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === "employee"
                      ? "bg-blue-500"
                      : activity.type === "leave"
                      ? "bg-green-500"
                      : "bg-purple-500"
                  }`}
                ></div>
                <div className="flex-1">
                  <p
                    className={`text-sm ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {activity.action}
                  </p>
                  <p
                    className={`text-xs ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-xl shadow-lg p-6`}
      >
        <h3
          className={`text-xl font-semibold mb-6 ${
            isDark ? "text-white" : "text-gray-800"
          }`}
        >
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/employees"
            className={`p-4 rounded-lg border-2 border-dashed ${
              isDark
                ? "border-gray-600 hover:border-gray-500 hover:bg-gray-700"
                : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
            } transition-all duration-200`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">👤</div>
              <p
                className={`font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Add New Employee
              </p>
              <p
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Register a new team member
              </p>
            </div>
          </Link>

          <Link
            to="/leave-requests"
            className={`p-4 rounded-lg border-2 border-dashed ${
              isDark
                ? "border-gray-600 hover:border-gray-500 hover:bg-gray-700"
                : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
            } transition-all duration-200`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">📋</div>
              <p
                className={`font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Review Leave Requests
              </p>
              <p
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Approve or reject requests
              </p>
            </div>
          </Link>

          <Link
            to="/profile"
            className={`p-4 rounded-lg border-2 border-dashed ${
              isDark
                ? "border-gray-600 hover:border-gray-500 hover:bg-gray-700"
                : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
            } transition-all duration-200`}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">⚙️</div>
              <p
                className={`font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Update Profile
              </p>
              <p
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Manage your account settings
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
