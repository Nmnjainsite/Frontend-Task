import type { Employee, LeaveRequest } from "../data/mockData";

const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

let employeesData: Employee[] = [];
let leaveRequestsData: LeaveRequest[] = [];

export const initializeMockData = async (): Promise<void> => {
  try {
    const {
      mockEmployees,
      mockLeaveRequests,
    }: { mockEmployees: Employee[]; mockLeaveRequests: LeaveRequest[] } =
      await import("../data/mockData");
    employeesData = [...mockEmployees];
    leaveRequestsData = [...mockLeaveRequests];
    console.log("✅ Mock data initialized successfully");
  } catch (error) {
    console.error("❌ Failed to initialize mock data:", error);
  }
};

export const employeeService = {
  getAll: async (): Promise<Employee[]> => {
    await delay(500);
    return [...employeesData];
  },

  getById: async (id: number): Promise<Employee | null> => {
    await delay(300);
    return employeesData.find((emp) => emp.id === id) || null;
  },

  create: async (employee: Omit<Employee, "id">): Promise<Employee> => {
    await delay(800);
    const newEmployee: Employee = {
      ...employee,
      id: Date.now(), // numeric ID
    };
    employeesData.push(newEmployee);
    return newEmployee;
  },

  update: async (
    id: number,
    updates: Partial<Employee>
  ): Promise<Employee | null> => {
    await delay(600);
    const index = employeesData.findIndex((emp) => emp.id === id);
    if (index === -1) return null;
    employeesData[index] = { ...employeesData[index], ...updates };
    return employeesData[index];
  },

  delete: async (id: number): Promise<boolean> => {
    await delay(400);
    const index = employeesData.findIndex((emp) => emp.id === id);
    if (index === -1) return false;
    employeesData.splice(index, 1);
    return true;
  },

  search: async (query: string): Promise<Employee[]> => {
    await delay(300);
    const q = query.toLowerCase();
    return employeesData.filter(
      (emp) =>
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q)
    );
  },

  getByDepartment: async (department: string): Promise<Employee[]> => {
    await delay(200);
    return employeesData.filter((emp) => emp.department === department);
  },

  getByStatus: async (status: Employee["status"]): Promise<Employee[]> => {
    await delay(200);
    return employeesData.filter((emp) => emp.status === status);
  },

  getPaginated: async (page = 1, limit = 10) => {
    await delay(400);
    const start = (page - 1) * limit;
    const data = employeesData.slice(start, start + limit);
    const totalPages = Math.ceil(employeesData.length / limit);
    return { data, total: employeesData.length, page, totalPages };
  },
};

export const leaveRequestService = {
  getAll: async (): Promise<LeaveRequest[]> => {
    await delay(400);
    return [...leaveRequestsData];
  },

  getById: async (id: number): Promise<LeaveRequest | null> => {
    await delay(300);
    return leaveRequestsData.find((req) => req.id === id) || null;
  },

  create: async (
    request: Omit<LeaveRequest, "id" | "status" | "submittedDate">
  ): Promise<LeaveRequest> => {
    await delay(800);
    const newRequest: LeaveRequest = {
      ...request,
      id: Date.now(),
      submittedDate: new Date().toISOString().split("T")[0],
      status: "Pending",
    };
    leaveRequestsData.push(newRequest);
    return newRequest;
  },

  update: async (
    id: number,
    updates: Partial<LeaveRequest>
  ): Promise<LeaveRequest | null> => {
    await delay(600);
    const index = leaveRequestsData.findIndex((req) => req.id === id);
    if (index === -1) return null;
    leaveRequestsData[index] = { ...leaveRequestsData[index], ...updates };
    return leaveRequestsData[index];
  },

  approve: async (
    id: number,
    approvedBy: string
  ): Promise<LeaveRequest | null> => {
    await delay(500);
    const index = leaveRequestsData.findIndex((req) => req.id === id);
    if (index === -1) return null;
    leaveRequestsData[index] = {
      ...leaveRequestsData[index],
      status: "Approved",
      reason: leaveRequestsData[index].reason,
    };
    return leaveRequestsData[index];
  },

  reject: async (
    id: number,
    rejectedBy: string
  ): Promise<LeaveRequest | null> => {
    await delay(500);
    const index = leaveRequestsData.findIndex((req) => req.id === id);
    if (index === -1) return null;
    leaveRequestsData[index] = {
      ...leaveRequestsData[index],
      status: "Rejected",
      reason: leaveRequestsData[index].reason,
    };
    return leaveRequestsData[index];
  },

  delete: async (id: number): Promise<boolean> => {
    await delay(400);
    const index = leaveRequestsData.findIndex((req) => req.id === id);
    if (index === -1) return false;
    leaveRequestsData.splice(index, 1);
    return true;
  },

  getByStatus: async (
    status: LeaveRequest["status"]
  ): Promise<LeaveRequest[]> => {
    await delay(300);
    return leaveRequestsData.filter((req) => req.status === status);
  },

  getByEmployee: async (employeeName: string): Promise<LeaveRequest[]> => {
    await delay(300);
    return leaveRequestsData.filter((req) => req.employee === employeeName);
  },

  getByLeaveType: async (leaveType: string): Promise<LeaveRequest[]> => {
    await delay(300);
    return leaveRequestsData.filter((req) => req.leaveType === leaveType);
  },
};

export const mockApiUtils = {
  resetData: async (): Promise<void> => {
    await initializeMockData();
  },

  getStats: async () => {
    await delay(200);
    return {
      totalEmployees: employeesData.length,
      activeEmployees: employeesData.filter((emp) => emp.status === "Active")
        .length,
      totalLeaveRequests: leaveRequestsData.length,
      pendingRequests: leaveRequestsData.filter(
        (req) => req.status === "Pending"
      ).length,
      approvedRequests: leaveRequestsData.filter(
        (req) => req.status === "Approved"
      ).length,
      rejectedRequests: leaveRequestsData.filter(
        (req) => req.status === "Rejected"
      ).length,
    };
  },

  simulateError: (shouldError = false): void => {
    if (shouldError) throw new Error("Simulated server error for testing");
  },
};
