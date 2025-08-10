export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  status: "Active" | "Inactive" | "On Leave";
  joinDate: string;
  avatar?: string;
}

export interface LeaveRequest {
  id: number;
  employee: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved" | "Rejected";
  submittedDate: string;
  reason?: string;
}

export const mockEmployees: Employee[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@caspr.com",
    department: "Engineering",
    role: "Senior Software Engineer",
    status: "Active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.johnson@caspr.com",
    department: "Marketing",
    role: "Marketing Manager",
    status: "Active",
    joinDate: "2022-11-20",
  },
  {
    id: 3,
    name: "Mike Davis",
    email: "mike.davis@caspr.com",
    department: "Engineering",
    role: "Frontend Developer",
    status: "Active",
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "Emily Chen",
    email: "emily.chen@caspr.com",
    department: "Design",
    role: "UX Designer",
    status: "On Leave",
    joinDate: "2022-08-05",
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@caspr.com",
    department: "Sales",
    role: "Sales Representative",
    status: "Active",
    joinDate: "2023-02-28",
  },
  {
    id: 6,
    name: "Lisa Brown",
    email: "lisa.brown@caspr.com",
    department: "HR",
    role: "HR Specialist",
    status: "Active",
    joinDate: "2022-12-01",
  },
  {
    id: 7,
    name: "Robert Taylor",
    email: "robert.taylor@caspr.com",
    department: "Engineering",
    role: "DevOps Engineer",
    status: "Active",
    joinDate: "2023-04-15",
  },
  {
    id: 8,
    name: "Jessica Miller",
    email: "jessica.miller@caspr.com",
    department: "Finance",
    role: "Financial Analyst",
    status: "Active",
    joinDate: "2022-09-12",
  },
  {
    id: 9,
    name: "Chris Anderson",
    email: "chris.anderson@caspr.com",
    department: "Marketing",
    role: "Content Creator",
    status: "Inactive",
    joinDate: "2022-07-08",
  },
  {
    id: 10,
    name: "Amanda White",
    email: "amanda.white@caspr.com",
    department: "Design",
    role: "Product Designer",
    status: "Active",
    joinDate: "2023-05-22",
  },
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 1,
    employee: "John Smith",
    leaveType: "Annual Leave",
    startDate: "2025-09-15",
    endDate: "2025-09-22",
    status: "Pending",
    submittedDate: "2025-08-01",
    reason: "Family vacation",
  },
  {
    id: 2,
    employee: "Sarah Johnson",
    leaveType: "Sick Leave",
    startDate: "2025-08-20",
    endDate: "2025-08-22",
    status: "Approved",
    submittedDate: "2025-08-19",
    reason: "Medical appointment",
  },
  {
    id: 3,
    employee: "Mike Davis",
    leaveType: "Personal Leave",
    startDate: "2025-09-01",
    endDate: "2025-09-03",
    status: "Pending",
    submittedDate: "2025-07-28",
    reason: "Personal matters",
  },
  {
    id: 4,
    employee: "Emily Chen",
    leaveType: "Maternity Leave",
    startDate: "2025-07-01",
    endDate: "2025-10-01",
    status: "Approved",
    submittedDate: "2025-06-15",
    reason: "Maternity leave",
  },
  {
    id: 5,
    employee: "David Wilson",
    leaveType: "Annual Leave",
    startDate: "2025-08-25",
    endDate: "2025-08-30",
    status: "Rejected",
    submittedDate: "2025-08-05",
    reason: "Vacation with family",
  },
];
