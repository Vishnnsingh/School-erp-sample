import { toast } from "sonner";
import { motion } from "motion/react";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../../components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import {
  Users,
  Search,
  Plus,
  Edit,
  Download,
  IndianRupee,
  Calendar,
  TrendingUp,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  DollarSign,
  Award,
  Briefcase,
} from "lucide-react";

interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  joiningDate: string;
  baseSalary: number;
  status: "active" | "on-leave" | "inactive";
  bankAccount: string;
  pfNumber?: string;
  photo?: string;
}

interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  year: number;
  baseSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: "pending" | "processed" | "paid";
  paidDate?: string;
}

interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  appliedDate: string;
}

const mockEmployees: Employee[] = [
  {
    id: "1",
    employeeId: "EMP001",
    name: "Dr. Rajesh Kumar",
    email: "rajesh.kumar@school.com",
    phone: "+91 98765 43210",
    designation: "Principal",
    department: "Administration",
    joiningDate: "2015-06-01",
    baseSalary: 85000,
    status: "active",
    bankAccount: "HDFC-1234567890",
    pfNumber: "PF001",
  },
  {
    id: "2",
    employeeId: "EMP002",
    name: "Mrs. Priya Sharma",
    email: "priya.sharma@school.com",
    phone: "+91 98765 43211",
    designation: "Senior Teacher",
    department: "Mathematics",
    joiningDate: "2018-08-15",
    baseSalary: 45000,
    status: "active",
    bankAccount: "ICICI-2345678901",
    pfNumber: "PF002",
  },
  {
    id: "3",
    employeeId: "EMP003",
    name: "Mr. Amit Patel",
    email: "amit.patel@school.com",
    phone: "+91 98765 43212",
    designation: "Teacher",
    department: "Science",
    joiningDate: "2020-01-10",
    baseSalary: 38000,
    status: "on-leave",
    bankAccount: "SBI-3456789012",
    pfNumber: "PF003",
  },
  {
    id: "4",
    employeeId: "EMP004",
    name: "Ms. Sneha Reddy",
    email: "sneha.reddy@school.com",
    phone: "+91 98765 43213",
    designation: "Accountant",
    department: "Finance",
    joiningDate: "2019-03-20",
    baseSalary: 35000,
    status: "active",
    bankAccount: "AXIS-4567890123",
    pfNumber: "PF004",
  },
];

const mockPayrolls: Payroll[] = [
  {
    id: "1",
    employeeId: "EMP001",
    employeeName: "Dr. Rajesh Kumar",
    month: "February",
    year: 2026,
    baseSalary: 85000,
    allowances: 15000,
    deductions: 8500,
    netSalary: 91500,
    status: "paid",
    paidDate: "2026-02-28",
  },
  {
    id: "2",
    employeeId: "EMP002",
    employeeName: "Mrs. Priya Sharma",
    month: "February",
    year: 2026,
    baseSalary: 45000,
    allowances: 8000,
    deductions: 4500,
    netSalary: 48500,
    status: "processed",
  },
  {
    id: "3",
    employeeId: "EMP003",
    employeeName: "Mr. Amit Patel",
    month: "February",
    year: 2026,
    baseSalary: 38000,
    allowances: 6000,
    deductions: 3800,
    netSalary: 40200,
    status: "pending",
  },
];

const mockLeaveRequests: LeaveRequest[] = [
  {
    id: "1",
    employeeId: "EMP003",
    employeeName: "Mr. Amit Patel",
    leaveType: "Sick Leave",
    startDate: "2026-03-01",
    endDate: "2026-03-03",
    days: 3,
    reason: "Medical treatment required",
    status: "approved",
    appliedDate: "2026-02-25",
  },
  {
    id: "2",
    employeeId: "EMP002",
    employeeName: "Mrs. Priya Sharma",
    leaveType: "Casual Leave",
    startDate: "2026-03-10",
    endDate: "2026-03-11",
    days: 2,
    reason: "Personal work",
    status: "pending",
    appliedDate: "2026-02-27",
  },
];

export default function HRPayroll() {
  const { isLoading, error, hasPermission } = useModuleStates();
  const [employees, setEmployees] = useState(mockEmployees);
  const [payrolls, setPayrolls] = useState(mockPayrolls);
  const [leaveRequests, setLeaveRequests] = useState(mockLeaveRequests);
  const [activeTab, setActiveTab] = useState("employees");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [payslipOpen, setPayslipOpen] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState<Payroll | null>(null);

  const departments = ["All", "Administration", "Mathematics", "Science", "English", "Finance", "IT"];

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      searchQuery === "" ||
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment =
      filterDepartment === "all" ||
      filterDepartment === "All" ||
      emp.department === filterDepartment;

    return matchesSearch && matchesDepartment;
  });

  const activeEmployees = employees.filter((e) => e.status === "active").length;
  const totalPayroll = payrolls.reduce((sum, p) => sum + p.netSalary, 0);
  const pendingPayrolls = payrolls.filter((p) => p.status === "pending").length;
  const pendingLeaves = leaveRequests.filter((l) => l.status === "pending").length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "on-leave":
        return <Badge className="bg-orange-100 text-orange-700">On Leave</Badge>;
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-700">Inactive</Badge>;
      default:
        return null;
    }
  };

  const getPayrollStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-700">Paid</Badge>;
      case "processed":
        return <Badge className="bg-blue-100 text-blue-700">Processed</Badge>;
      case "pending":
        return <Badge className="bg-orange-100 text-orange-700">Pending</Badge>;
      default:
        return null;
    }
  };

  const getLeaveStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-700">Approved</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-700">Rejected</Badge>;
      default:
        return null;
    }
  };

  const openEmployeeDetails = (employee: Employee) => {
    setSelectedEmployee(employee);
    setDetailsOpen(true);
  };

  const openPayslip = (payroll: Payroll) => {
    setSelectedPayroll(payroll);
    setPayslipOpen(true);
  };

  const handleApproveLeave = (leaveId: string) => {
    setLeaveRequests(
      leaveRequests.map((leave) =>
        leave.id === leaveId ? { ...leave, status: "approved" as const } : leave
      )
    );
    toast.success("Leave request approved");
  };

  const handleRejectLeave = (leaveId: string) => {
    setLeaveRequests(
      leaveRequests.map((leave) =>
        leave.id === leaveId ? { ...leave, status: "rejected" as const } : leave
      )
    );
    toast.error("Leave request rejected");
  };

  const processPayroll = (payrollId: string) => {
    setPayrolls(
      payrolls.map((p) =>
        p.id === payrollId ? { ...p, status: "processed" as const } : p
      )
    );
    toast.success("Payroll processed successfully");
  };

  const markAsPaid = (payrollId: string) => {
    setPayrolls(
      payrolls.map((p) =>
        p.id === payrollId
          ? {
              ...p,
              status: "paid" as const,
              paidDate: new Date().toISOString().split("T")[0],
            }
          : p
      )
    );
    toast.success("Payroll marked as paid");
  };

  return (
    <ModuleWrapper
      isLoading={isLoading}
      error={error}
      hasPermission={hasPermission}
      title="HR & Payroll Management"
      description="Manage employees, payroll, and leave requests"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">HR & Payroll Management</h1>
                <p className="text-muted-foreground">
                  Manage employees, payroll, and leave requests
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => toast.success("Report exported!")}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Employee
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Employees</p>
                  <p className="text-2xl font-bold">{employees.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Active Staff</p>
                  <p className="text-2xl font-bold text-green-600">{activeEmployees}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Monthly Payroll</p>
                  <p className="text-2xl font-bold text-purple-600">
                    ₹{totalPayroll.toLocaleString()}
                  </p>
                </div>
                <IndianRupee className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Pending Requests</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {pendingLeaves + pendingPayrolls}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="payroll">Payroll</TabsTrigger>
            <TabsTrigger value="leaves">Leave Management</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Employees Tab */}
          <TabsContent value="employees">
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search employees..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                    <SelectTrigger>
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Employee Directory ({filteredEmployees.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Designation</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEmployees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell className="font-mono font-semibold">
                          {employee.employeeId}
                        </TableCell>
                        <TableCell className="font-medium">{employee.name}</TableCell>
                        <TableCell>{employee.designation}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{employee.department}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{employee.email}</TableCell>
                        <TableCell className="text-sm">{employee.phone}</TableCell>
                        <TableCell>{getStatusBadge(employee.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEmployeeDetails(employee)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payroll Tab */}
          <TabsContent value="payroll">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Payroll Records - February 2026</CardTitle>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Generate Payroll
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Month</TableHead>
                      <TableHead>Base Salary</TableHead>
                      <TableHead>Allowances</TableHead>
                      <TableHead>Deductions</TableHead>
                      <TableHead>Net Salary</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrolls.map((payroll) => (
                      <TableRow key={payroll.id}>
                        <TableCell className="font-medium">
                          {payroll.employeeName}
                        </TableCell>
                        <TableCell>
                          {payroll.month} {payroll.year}
                        </TableCell>
                        <TableCell>₹{payroll.baseSalary.toLocaleString()}</TableCell>
                        <TableCell className="text-green-600">
                          +₹{payroll.allowances.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-red-600">
                          -₹{payroll.deductions.toLocaleString()}
                        </TableCell>
                        <TableCell className="font-semibold text-lg">
                          ₹{payroll.netSalary.toLocaleString()}
                        </TableCell>
                        <TableCell>{getPayrollStatusBadge(payroll.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openPayslip(payroll)}
                            >
                              <FileText className="h-4 w-4" />
                            </Button>
                            {payroll.status === "pending" && (
                              <Button
                                size="sm"
                                onClick={() => processPayroll(payroll.id)}
                              >
                                Process
                              </Button>
                            )}
                            {payroll.status === "processed" && (
                              <Button
                                size="sm"
                                variant="default"
                                onClick={() => markAsPaid(payroll.id)}
                              >
                                Mark Paid
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leave Management Tab */}
          <TabsContent value="leaves">
            <Card>
              <CardHeader>
                <CardTitle>Leave Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Leave Type</TableHead>
                      <TableHead>Start Date</TableHead>
                      <TableHead>End Date</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Applied On</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveRequests.map((leave) => (
                      <TableRow key={leave.id}>
                        <TableCell className="font-medium">
                          {leave.employeeName}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{leave.leaveType}</Badge>
                        </TableCell>
                        <TableCell>{leave.startDate}</TableCell>
                        <TableCell>{leave.endDate}</TableCell>
                        <TableCell>
                          <Badge>{leave.days} days</Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {leave.reason}
                        </TableCell>
                        <TableCell>{leave.appliedDate}</TableCell>
                        <TableCell>{getLeaveStatusBadge(leave.status)}</TableCell>
                        <TableCell>
                          {leave.status === "pending" && (
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="default"
                                onClick={() => handleApproveLeave(leave.id)}
                              >
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleRejectLeave(leave.id)}
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Salary Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departments.slice(1).map((dept) => {
                      const deptEmployees = employees.filter(
                        (e) => e.department === dept
                      );
                      const totalSalary = deptEmployees.reduce(
                        (sum, e) => sum + e.baseSalary,
                        0
                      );
                      const percentage =
                        (totalSalary /
                          employees.reduce((sum, e) => sum + e.baseSalary, 0)) *
                        100;

                      return (
                        <div key={dept}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{dept}</span>
                            <span className="text-sm text-muted-foreground">
                              ₹{totalSalary.toLocaleString()} ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Department-wise Headcount</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departments.slice(1).map((dept) => {
                      const count = employees.filter(
                        (e) => e.department === dept
                      ).length;
                      const percentage = (count / employees.length) * 100;

                      return (
                        <div key={dept} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              <span className="font-bold text-primary">{count}</span>
                            </div>
                            <div>
                              <p className="font-medium">{dept}</p>
                              <p className="text-sm text-muted-foreground">
                                {percentage.toFixed(1)}% of total
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Employee Details Dialog */}
        <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
          <DialogContent className="max-w-2xl">
            {selectedEmployee && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedEmployee.name}</DialogTitle>
                  <DialogDescription>Complete employee information</DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Employee ID
                      </h4>
                      <p className="font-mono">{selectedEmployee.employeeId}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Status
                      </h4>
                      {getStatusBadge(selectedEmployee.status)}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Email
                      </h4>
                      <p>{selectedEmployee.email}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Phone
                      </h4>
                      <p>{selectedEmployee.phone}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Designation
                      </h4>
                      <p>{selectedEmployee.designation}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Department
                      </h4>
                      <Badge variant="outline">{selectedEmployee.department}</Badge>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Joining Date
                      </h4>
                      <p>{selectedEmployee.joiningDate}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Base Salary
                      </h4>
                      <p className="text-lg font-semibold text-green-600">
                        ₹{selectedEmployee.baseSalary.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Bank Account
                      </h4>
                      <p className="font-mono text-sm">{selectedEmployee.bankAccount}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        PF Number
                      </h4>
                      <p className="font-mono text-sm">
                        {selectedEmployee.pfNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Payslip Dialog */}
        <Dialog open={payslipOpen} onOpenChange={setPayslipOpen}>
          <DialogContent className="max-w-3xl">
            {selectedPayroll && (
              <>
                <DialogHeader>
                  <DialogTitle>Payslip - {selectedPayroll.month} {selectedPayroll.year}</DialogTitle>
                  <DialogDescription>
                    {selectedPayroll.employeeName}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 p-6 border rounded-lg">
                  <div className="text-center pb-4 border-b">
                    <h2 className="text-2xl font-bold mb-2">School Name</h2>
                    <p className="text-sm text-muted-foreground">Payslip for {selectedPayroll.month} {selectedPayroll.year}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-4">Employee Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Name:</span>
                          <span className="font-medium">{selectedPayroll.employeeName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Employee ID:</span>
                          <span className="font-mono">{selectedPayroll.employeeId}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-4">Payment Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Month/Year:</span>
                          <span>{selectedPayroll.month} {selectedPayroll.year}</span>
                        </div>
                        {selectedPayroll.paidDate && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Paid Date:</span>
                            <span>{selectedPayroll.paidDate}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Earnings</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between p-2 bg-muted rounded">
                        <span>Base Salary</span>
                        <span className="font-semibold">₹{selectedPayroll.baseSalary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-muted rounded">
                        <span>Allowances</span>
                        <span className="font-semibold text-green-600">+₹{selectedPayroll.allowances.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Deductions</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between p-2 bg-muted rounded">
                        <span>Tax & PF</span>
                        <span className="font-semibold text-red-600">-₹{selectedPayroll.deductions.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
                      <span className="text-lg font-bold">Net Salary</span>
                      <span className="text-2xl font-bold text-primary">
                        ₹{selectedPayroll.netSalary.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setPayslipOpen(false)}>
                    Close
                  </Button>
                  <Button onClick={() => toast.success("Payslip downloaded!")}>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ModuleWrapper>
  );
}