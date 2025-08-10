import React, { useState, useMemo } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { mockLeaveRequests, LeaveRequest } from "../data/mockData";

const LeaveRequests: React.FC = () => {
  const { isDark } = useTheme();
  const [statusFilter, setStatusFilter] = useState("");
  const [leaveTypeFilter, setLeaveTypeFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [leaveRequests, setLeaveRequests] =
    useState<LeaveRequest[]>(mockLeaveRequests);

  const leaveTypes = useMemo(() => {
    return Array.from(new Set(leaveRequests.map((req) => req.leaveType)));
  }, [leaveRequests]);

  const filteredRequests = useMemo(() => {
    return leaveRequests.filter((request) => {
      const matchesSearch = request.employee
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || request.status === statusFilter;
      const matchesLeaveType =
        !leaveTypeFilter || request.leaveType === leaveTypeFilter;

      return matchesSearch && matchesStatus && matchesLeaveType;
    });
  }, [leaveRequests, searchTerm, statusFilter, leaveTypeFilter]);

  const handleStatusChange = (
    id: number,
    newStatus: "Approved" | "Rejected"
  ) => {
    setLeaveRequests((requests) =>
      requests.map((request) =>
        request.id === id ? { ...request, status: newStatus } : request
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getLeaveTypeIcon = (type: string) => {
    switch (type) {
      case "Annual Leave":
        return "🏖️";
      case "Sick Leave":
        return "🏥";
      case "Personal Leave":
        return "👤";
      case "Maternity Leave":
        return "👶";
      case "Emergency Leave":
        return "🚨";
      default:
        return "📅";
    }
  };

  const calculateLeaveDays = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            className={`text-3xl font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            Leave Requests
          </h1>
          <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Review and manage employee leave requests
          </p>
        </div>
        <div
          className={`mt-4 sm:mt-0 px-4 py-2 rounded-lg ${
            isDark ? "bg-gray-800" : "bg-white"
          } shadow`}
        >
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            {leaveRequests.filter((req) => req.status === "Pending").length}{" "}
            pending requests
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {["Pending", "Approved", "Rejected"].map((status) => {
          const count = leaveRequests.filter(
            (req) => req.status === status
          ).length;
          return (
            <div
              key={status}
              className={`${
                isDark ? "bg-gray-800" : "bg-white"
              } rounded-lg shadow p-4`}
            >
              <div className="flex items-center">
                <div
                  className={`w-3 h-3 rounded-full mr-3 ${
                    status === "Approved"
                      ? "bg-green-500"
                      : status === "Rejected"
                      ? "bg-red-500"
                      : "bg-yellow-500"
                  }`}
                ></div>
                <div>
                  <p
                    className={`text-2xl font-bold ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {count}
                  </p>
                  <p
                    className={`text-sm ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {status}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        <div
          className={`${
            isDark ? "bg-gray-800" : "bg-white"
          } rounded-lg shadow p-4`}
        >
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full mr-3 bg-blue-500"></div>
            <div>
              <p
                className={`text-2xl font-bold ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                {leaveRequests.length}
              </p>
              <p
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Total
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-lg shadow p-6`}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label
              className={`block text-sm font-medium ${
                isDark ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Search Employee
            </label>
            <input
              type="text"
              placeholder="Search by employee name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full px-3 py-2 border rounded-md ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            />
          </div>

          <div>
            <label
              className={`block text-sm font-medium ${
                isDark ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`w-full px-3 py-2 border rounded-md ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label
              className={`block text-sm font-medium ${
                isDark ? "text-gray-300" : "text-gray-700"
              } mb-2`}
            >
              Leave Type
            </label>
            <select
              value={leaveTypeFilter}
              onChange={(e) => setLeaveTypeFilter(e.target.value)}
              className={`w-full px-3 py-2 border rounded-md ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            >
              <option value="">All Types</option>
              {leaveTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("");
                setLeaveTypeFilter("");
              }}
              className={`w-full px-4 py-2 border border-gray-300 rounded-md text-sm font-medium ${
                isDark
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              } transition-colors duration-200`}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
        Showing {filteredRequests.length} of {leaveRequests.length} leave
        requests
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-lg shadow overflow-hidden`}
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className={isDark ? "bg-gray-700" : "bg-gray-50"}>
              <tr>
                <th
                  className={`px-6 py-3 text-left text-xs font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  } uppercase tracking-wider`}
                >
                  Employee
                </th>
                <th
                  className={`px-6 py-3 text-left text-xs font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  } uppercase tracking-wider`}
                >
                  Leave Type
                </th>
                <th
                  className={`px-6 py-3 text-left text-xs font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  } uppercase tracking-wider`}
                >
                  Duration
                </th>
                <th
                  className={`px-6 py-3 text-left text-xs font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  } uppercase tracking-wider`}
                >
                  Dates
                </th>
                <th
                  className={`px-6 py-3 text-left text-xs font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  } uppercase tracking-wider`}
                >
                  Status
                </th>
                <th
                  className={`px-6 py-3 text-right text-xs font-medium ${
                    isDark ? "text-gray-300" : "text-gray-500"
                  } uppercase tracking-wider`}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isDark ? "divide-gray-700" : "divide-gray-200"
              }`}
            >
              {filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  className={
                    isDark
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-white hover:bg-gray-50"
                  }
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-purple-500 flex items-center justify-center text-white font-medium">
                          {request.employee
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                      </div>
                      <div className="ml-4">
                        <div
                          className={`text-sm font-medium ${
                            isDark ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {request.employee}
                        </div>
                        <div
                          className={`text-sm ${
                            isDark ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          Submitted {request.submittedDate}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">
                        {getLeaveTypeIcon(request.leaveType)}
                      </span>
                      <span
                        className={`text-sm ${
                          isDark ? "text-gray-300" : "text-gray-900"
                        }`}
                      >
                        {request.leaveType}
                      </span>
                    </div>
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                      isDark ? "text-gray-300" : "text-gray-900"
                    }`}
                  >
                    {calculateLeaveDays(request.startDate, request.endDate)}{" "}
                    days
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                      isDark ? "text-gray-300" : "text-gray-900"
                    }`}
                  >
                    <div>
                      <div className="font-medium">{request.startDate}</div>
                      <div
                        className={`text-xs ${
                          isDark ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        to {request.endDate}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {request.status === "Pending" ? (
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() =>
                            handleStatusChange(request.id, "Approved")
                          }
                          className="bg-green-100 text-green-800 hover:bg-green-200 px-3 py-1 rounded-md text-xs font-medium transition-colors duration-200"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            handleStatusChange(request.id, "Rejected")
                          }
                          className="bg-red-100 text-red-800 hover:bg-red-200 px-3 py-1 rounded-md text-xs font-medium transition-colors duration-200"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`text-xs ${
                          isDark ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {request.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRequests.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">📅</div>
            <p
              className={`text-sm ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              No leave requests found matching your criteria
            </p>
          </div>
        )}
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-lg shadow p-6`}
      >
        <h3
          className={`text-lg font-medium mb-4 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Quick Stats
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {leaveRequests.reduce(
                  (total, req) =>
                    total + calculateLeaveDays(req.startDate, req.endDate),
                  0
                )}
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Total Leave Days
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {leaveRequests
                  .filter((req) => req.status === "Approved")
                  .reduce(
                    (total, req) =>
                      total + calculateLeaveDays(req.startDate, req.endDate),
                    0
                  )}
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Approved Days
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {leaveRequests
                  .filter((req) => req.status === "Pending")
                  .reduce(
                    (total, req) =>
                      total + calculateLeaveDays(req.startDate, req.endDate),
                    0
                  )}
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Pending Days
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg ${
              isDark ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {leaveTypes.length}
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Leave Types
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveRequests;
