import { useState } from "react";
import {
  Calendar,
  Users,
  UserCheck,
  UserX,
  TrendingUp,
  Download,
  Filter,
  Search,
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Attendance() {
  const [activeTab, setActiveTab] = useState("mark");
  const [selectedClass, setSelectedClass] = useState("12-A");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [markAttendanceOpen, setMarkAttendanceOpen] = useState(false);
  const [sendAlertOpen, setSendAlertOpen] = useState(false);
  const [viewHistoryOpen, setViewHistoryOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const { isLoading, error, hasPermission } = useModuleStates();

  // Mock data
  const stats = [
    {
      title: "Present Today",
      value: "2,345",
      percentage: 94,
      icon: UserCheck,
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-900"
    },
    {
      title: "Absent Today",
      value: "155",
      percentage: 6,
      icon: UserX,
      color: "text-red-600",
      bg: "bg-red-100 dark:bg-red-900"
    },
    {
      title: "On Leave",
      value: "45",
      percentage: 2,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-100 dark:bg-orange-900"
    },
    {
      title: "Below 75%",
      value: "78",
      percentage: 3,
      icon: AlertTriangle,
      color: "text-yellow-600",
      bg: "bg-yellow-100 dark:bg-yellow-900"
    }
  ];

  const students = [
    {
      id: 1,
      rollNo: "12A01",
      name: "Aarav Sharma",
      class: "12-A",
      status: "present",
      percentage: 95,
      presentDays: 190,
      totalDays: 200,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      rollNo: "12A02",
      name: "Diya Patel",
      class: "12-A",
      status: "absent",
      percentage: 92,
      presentDays: 184,
      totalDays: 200,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      rollNo: "12A03",
      name: "Rohan Kumar",
      class: "12-A",
      status: "present",
      percentage: 88,
      presentDays: 176,
      totalDays: 200,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    {
      id: 4,
      rollNo: "12A04",
      name: "Ananya Singh",
      class: "12-A",
      status: "leave",
      percentage: 90,
      presentDays: 180,
      totalDays: 200,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    {
      id: 5,
      rollNo: "12A05",
      name: "Ishaan Verma",
      class: "12-A",
      status: "present",
      percentage: 72,
      presentDays: 144,
      totalDays: 200,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    }
  ];

  const attendanceTrend = [
    { month: "Aug", present: 92, absent: 8 },
    { month: "Sep", present: 94, absent: 6 },
    { month: "Oct", present: 91, absent: 9 },
    { month: "Nov", present: 95, absent: 5 },
    { month: "Dec", present: 93, absent: 7 },
    { month: "Jan", present: 94, absent: 6 }
  ];

  const classWiseAttendance = [
    { class: "12-A", present: 45, absent: 5 },
    { class: "12-B", present: 48, absent: 2 },
    { class: "11-A", present: 42, absent: 8 },
    { class: "11-B", present: 46, absent: 4 },
    { class: "10-A", present: 44, absent: 6 },
    { class: "10-B", present: 47, absent: 3 }
  ];

  const [attendance, setAttendance] = useState<Record<number, "present" | "absent" | "leave">>(
    students.reduce((acc, student) => ({ ...acc, [student.id]: student.status as any }), {})
  );

  const toggleAttendance = (studentId: number) => {
    const statuses: Array<"present" | "absent" | "leave"> = ["present", "absent", "leave"];
    const currentStatus = attendance[studentId];
    const currentIndex = statuses.indexOf(currentStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    setAttendance({ ...attendance, [studentId]: nextStatus });
  };

  const saveAttendance = () => {
    const presentCount = Object.values(attendance).filter(status => status === "present").length;
    const absentCount = Object.values(attendance).filter(status => status === "absent").length;

    toast.success(`Attendance saved: ${presentCount} present, ${absentCount} absent`);
    setMarkAttendanceOpen(false);
  };

  const sendAbsentAlert = () => {
    const absentStudents = students.filter(s => attendance[s.id] === "absent");
    toast.success(`Sent SMS/Email alerts to ${absentStudents.length} parents`);
    setSendAlertOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-green-500">Present</Badge>;
      case "absent":
        return <Badge className="bg-red-500">Absent</Badge>;
      case "leave":
        return <Badge className="bg-orange-500">Leave</Badge>;
      default:
        return null;
    }
  };

  const getStatusColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 75) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Attendance Management</h1>
              <p className="text-muted-foreground">Track and manage student attendance</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => toast.success("Report exported")}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button onClick={() => setSendAlertOpen(true)} variant="outline">
                <Bell className="h-4 w-4 mr-2" />
                Send Alerts
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <Badge variant="outline">{stat.percentage}%</Badge>
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.title}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="defaulters">Defaulters</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Mark Attendance Tab */}
            <TabsContent value="mark" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Attendance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Filters */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <Label>Class & Section</Label>
                      <Select value={selectedClass} onValueChange={setSelectedClass}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12-A">Class 12-A</SelectItem>
                          <SelectItem value="12-B">Class 12-B</SelectItem>
                          <SelectItem value="11-A">Class 11-A</SelectItem>
                          <SelectItem value="11-B">Class 11-B</SelectItem>
                          <SelectItem value="10-A">Class 10-A</SelectItem>
                          <SelectItem value="10-B">Class 10-B</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <Label>Date</Label>
                      <Input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>
                    <div className="flex-1">
                      <Label>Search Student</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Roll No or Name" className="pl-10" />
                      </div>
                    </div>
                  </div>

                  {/* Student List */}
                  <div className="rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Roll No</TableHead>
                          <TableHead>Student Name</TableHead>
                          <TableHead>Attendance %</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {students.map((student) => (
                          <TableRow key={student.id}>
                            <TableCell className="font-medium">{student.rollNo}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <img
                                  src={student.image}
                                  alt={student.name}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                {student.name}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Progress value={student.percentage} className="w-16" />
                                <span className={`text-sm font-medium ${getStatusColor(student.percentage)}`}>
                                  {student.percentage}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>{getStatusBadge(attendance[student.id])}</TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => toggleAttendance(student.id)}
                                >
                                  Toggle
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    setSelectedStudent(student);
                                    setViewHistoryOpen(true);
                                  }}
                                >
                                  History
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Save Button */}
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Present: {Object.values(attendance).filter(s => s === "present").length} |
                      Absent: {Object.values(attendance).filter(s => s === "absent").length} |
                      Leave: {Object.values(attendance).filter(s => s === "leave").length}
                    </div>
                    <Button onClick={saveAttendance}>
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Save Attendance
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={attendanceTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="present" stroke="#10b981" strokeWidth={2} />
                        <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Class-wise Attendance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={classWiseAttendance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="class" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="present" fill="#10b981" />
                        <Bar dataKey="absent" fill="#ef4444" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Defaulters Tab */}
            <TabsContent value="defaulters" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Students Below 75% Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Roll No</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Attendance %</TableHead>
                        <TableHead>Present/Total</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.filter(s => s.percentage < 75).map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.rollNo}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <img
                                src={student.image}
                                alt={student.name}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                              {student.name}
                            </div>
                          </TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>
                            <span className="text-red-600 font-semibold">{student.percentage}%</span>
                          </TableCell>
                          <TableCell>{student.presentDays}/{student.totalDays}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              <Bell className="h-4 w-4 mr-2" />
                              Alert Parent
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Overall Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Average Attendance</span>
                        <span className="text-sm font-semibold">94%</span>
                      </div>
                      <Progress value={94} />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Best Class</span>
                        <span className="text-sm font-semibold">12-B (96%)</span>
                      </div>
                      <Progress value={96} />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Lowest Class</span>
                        <span className="text-sm font-semibold">11-A (88%)</span>
                      </div>
                      <Progress value={88} />
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Attendance Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Present", value: 94 },
                            { name: "Absent", value: 4 },
                            { name: "Leave", value: 2 }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          <Cell fill="#10b981" />
                          <Cell fill="#ef4444" />
                          <Cell fill="#f59e0b" />
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Send Alert Dialog */}
          <Dialog open={sendAlertOpen} onOpenChange={setSendAlertOpen}>
            <DialogContent aria-describedby="alert-description">
              <DialogHeader>
                <DialogTitle>Send Absence Alerts</DialogTitle>
                <DialogDescription id="alert-description">
                  Send SMS/Email to parents of absent students
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <div className="text-sm font-semibold mb-2">Alert Summary:</div>
                  <div className="text-sm text-muted-foreground">
                    • Absent students today: {students.filter(s => attendance[s.id] === "absent").length}
                    <br />
                    • Alerts will be sent via: SMS & Email
                    <br />
                    • Message: "Your ward was marked absent today. Please contact school if this is incorrect."
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSendAlertOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={sendAbsentAlert}>
                  <Bell className="h-4 w-4 mr-2" />
                  Send Alerts
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View History Dialog */}
          <Dialog open={viewHistoryOpen} onOpenChange={setViewHistoryOpen}>
            <DialogContent className="max-w-2xl" aria-describedby="history-description">
              <DialogHeader>
                <DialogTitle>Attendance History - {selectedStudent?.name}</DialogTitle>
                <DialogDescription id="history-description">
                  Complete attendance record for the current academic year
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold text-green-600">{selectedStudent?.presentDays}</div>
                      <div className="text-sm text-muted-foreground">Present Days</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold text-red-600">
                        {selectedStudent?.totalDays - selectedStudent?.presentDays}
                      </div>
                      <div className="text-sm text-muted-foreground">Absent Days</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold text-primary">{selectedStudent?.percentage}%</div>
                      <div className="text-sm text-muted-foreground">Attendance</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-muted p-4 rounded-lg text-sm">
                  <strong>Note:</strong> Student requires minimum 75% attendance for exam eligibility.
                  Current status: {selectedStudent?.percentage >= 75 ? (
                    <span className="text-green-600 font-semibold">Eligible</span>
                  ) : (
                    <span className="text-red-600 font-semibold">Not Eligible</span>
                  )}
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setViewHistoryOpen(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}