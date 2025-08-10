import React, { useState, useMemo } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  ColumnFiltersState,
  SortingState,
} from "@tanstack/react-table";
import { useTheme } from "../contexts/ThemeContext";
import { mockEmployees, Employee } from "../data/mockData";

const columnHelper = createColumnHelper<Employee>();

const EmployeeDirectory: React.FC = () => {
  const { isDark } = useTheme();
  const [data, setData] = useState(mockEmployees);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Inactive":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      case "On Leave":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor("name", {
        header: "Employee",
        cell: (info) => (
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 h-10 w-10">
              <div className="h-10 w-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-medium text-sm">
                {getInitials(info.getValue())}
              </div>
            </div>
            <div>
              <div
                className={`text-sm font-medium ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                {info.getValue()}
              </div>
              <div
                className={`text-sm ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {info.row.original.email}
              </div>
            </div>
          </div>
        ),
      }),
      columnHelper.accessor("department", {
        header: "Department",
        cell: (info) => (
          <span
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-900"}`}
          >
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("role", {
        header: "Role",
        cell: (info) => (
          <span
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-900"}`}
          >
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => (
          <span
            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
              info.getValue()
            )}`}
          >
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("joinDate", {
        header: "Join Date",
        cell: (info) => (
          <span
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-900"}`}
          >
            {new Date(info.getValue()).toLocaleDateString()}
          </span>
        ),
      }),
      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: (info) => (
          <div className="flex space-x-2">
            <button
              className={`text-indigo-600 hover:text-indigo-900 text-sm font-medium ${
                isDark ? "hover:text-indigo-400" : ""
              }`}
              onClick={() => console.log("Edit", info.row.original)}
            >
              Edit
            </button>
            <button
              className={`text-red-600 hover:text-red-900 text-sm font-medium ${
                isDark ? "hover:text-red-400" : ""
              }`}
              onClick={() => handleDelete(info.row.original.id)}
            >
              Delete
            </button>
          </div>
        ),
      }),
    ],
    [isDark]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setData((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  const departments = useMemo(() => {
    return Array.from(new Set(data.map((emp) => emp.department)));
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            className={`text-3xl font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            Employee Directory
          </h1>
          <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Manage and view all employees in your organization
          </p>
        </div>
        <button className="mt-4 sm:mt-0 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200">
          Add Employee
        </button>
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
              Search
            </label>
            <input
              type="text"
              placeholder="Search employees..."
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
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
              Department
            </label>
            <select
              value={
                (table.getColumn("department")?.getFilterValue() as string) ??
                ""
              }
              onChange={(e) =>
                table
                  .getColumn("department")
                  ?.setFilterValue(e.target.value || undefined)
              }
              className={`w-full px-3 py-2 border rounded-md ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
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
              value={
                (table.getColumn("status")?.getFilterValue() as string) ?? ""
              }
              onChange={(e) =>
                table
                  .getColumn("status")
                  ?.setFilterValue(e.target.value || undefined)
              }
              className={`w-full px-3 py-2 border rounded-md ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-900"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setGlobalFilter("");
                table.resetColumnFilters();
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
        Showing {table.getFilteredRowModel().rows.length} of {data.length}{" "}
        employees
      </div>

      <div
        className={`${
          isDark ? "bg-gray-800" : "bg-white"
        } rounded-lg shadow overflow-hidden`}
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className={isDark ? "bg-gray-700" : "bg-gray-50"}>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className={`px-6 py-3 text-left text-xs font-medium ${
                        isDark ? "text-gray-300" : "text-gray-500"
                      } uppercase tracking-wider cursor-pointer select-none`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center space-x-1">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: " 🔼",
                          desc: " 🔽",
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody
              className={`divide-y ${
                isDark ? "divide-gray-700" : "divide-gray-200"
              }`}
            >
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={`${
                    isDark
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-white hover:bg-gray-50"
                  } transition-colors duration-200`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          className={`${
            isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          } px-6 py-3 border-t flex items-center justify-between`}
        >
          <div className="flex items-center space-x-2">
            <button
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className={`px-3 py-1 text-sm font-medium rounded ${
                !table.getCanPreviousPage()
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : isDark
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              First
            </button>
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className={`px-3 py-1 text-sm font-medium rounded ${
                !table.getCanPreviousPage()
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : isDark
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Previous
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className={`px-3 py-1 text-sm font-medium rounded ${
                !table.getCanNextPage()
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : isDark
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Next
            </button>
            <button
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className={`px-3 py-1 text-sm font-medium rounded ${
                !table.getCanNextPage()
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : isDark
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Last
            </button>
          </div>

          <div
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-700"}`}
          >
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </div>

          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
            className={`px-3 py-1 text-sm border rounded ${
              isDark
                ? "bg-gray-700 border-gray-600 text-white"
                : "bg-white border-gray-300 text-gray-900"
            }`}
          >
            {[5, 10, 20, 50].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                Show {pageSize}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDirectory;
