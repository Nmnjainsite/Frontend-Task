import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import type { Employee, LeaveRequest } from "../data/mockData";

interface EmployeeContextType {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  departmentFilter: string;
  statusFilter: string;

  setEmployees: (employees: Employee[]) => void;
  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, updates: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchTerm: (term: string) => void;
  setDepartmentFilter: (department: string) => void;
  setStatusFilter: (status: string) => void;
  clearFilters: () => void;
}

interface LeaveRequestContextType {
  leaveRequests: LeaveRequest[];
  loading: boolean;
  error: string | null;
  statusFilter: string;
  typeFilter: string;

  setLeaveRequests: (requests: LeaveRequest[]) => void;
  addLeaveRequest: (request: LeaveRequest) => void;
  updateLeaveRequest: (id: string, updates: Partial<LeaveRequest>) => void;
  approveRequest: (id: string, approvedBy: string) => void;
  rejectRequest: (id: string, rejectedBy: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setStatusFilter: (status: string) => void;
  setTypeFilter: (type: string) => void;
  clearFilters: () => void;
}

interface AppContextType {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(
  undefined
);
const LeaveRequestContext = createContext<LeaveRequestContextType | undefined>(
  undefined
);
const AppContext = createContext<AppContextType | undefined>(undefined);

export const EmployeeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const addEmployee = (employee: Employee) => {
    setEmployees((prev) => [...prev, employee]);
  };

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((emp: any) => (emp.id === id ? { ...emp, ...updates } : emp))
    );
  };

  const deleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp: any) => emp.id !== id));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setDepartmentFilter("");
    setStatusFilter("");
  };

  const value: EmployeeContextType = {
    employees,
    loading,
    error,
    searchTerm,
    departmentFilter,
    statusFilter,
    setEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    setLoading,
    setError,
    setSearchTerm,
    setDepartmentFilter,
    setStatusFilter,
    clearFilters,
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const LeaveRequestProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const addLeaveRequest = (request: LeaveRequest) => {
    setLeaveRequests((prev) => [...prev, request]);
  };

  const updateLeaveRequest = (id: string, updates: Partial<LeaveRequest>) => {
    setLeaveRequests((prev) =>
      prev.map((req: any) => (req.id === id ? { ...req, ...updates } : req))
    );
  };

  const approveRequest = (id: string, approvedBy: string) => {
    setLeaveRequests((prev) =>
      prev.map((req: any) =>
        req.id === id
          ? {
              ...req,
              status: "Approved",
              approvedBy,
              approvedDate: new Date().toISOString().split("T")[0],
            }
          : req
      )
    );
  };

  const rejectRequest = (id: string, rejectedBy: string) => {
    setLeaveRequests((prev) =>
      prev.map((req: any) =>
        req.id === id
          ? {
              ...req,
              status: "Rejected",
              rejectedBy,
              rejectedDate: new Date().toISOString().split("T")[0],
            }
          : req
      )
    );
  };

  const clearFilters = () => {
    setStatusFilter("");
    setTypeFilter("");
  };

  const value: LeaveRequestContextType = {
    leaveRequests,
    loading,
    error,
    statusFilter,
    typeFilter,
    setLeaveRequests,
    addLeaveRequest,
    updateLeaveRequest,
    approveRequest,
    rejectRequest,
    setLoading,
    setError,
    setStatusFilter,
    setTypeFilter,
    clearFilters,
  };

  return (
    <LeaveRequestContext.Provider value={value}>
      {children}
    </LeaveRequestContext.Provider>
  );
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      return saved === "dark";
    }
    return false;
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const setTheme = (dark: boolean) => {
    setIsDark(dark);
  };

  const value: AppContextType = {
    isDark,
    toggleTheme,
    setTheme,
    sidebarOpen,
    setSidebarOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployee must be used within an EmployeeProvider");
  }
  return context;
};

export const useLeaveRequest = () => {
  const context = useContext(LeaveRequestContext);
  if (!context) {
    throw new Error(
      "useLeaveRequest must be used within a LeaveRequestProvider"
    );
  }
  return context;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

export const CombinedProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  return (
    <AppProvider>
      <EmployeeProvider>
        <LeaveRequestProvider>{children}</LeaveRequestProvider>
      </EmployeeProvider>
    </AppProvider>
  );
};
