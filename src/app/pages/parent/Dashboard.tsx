import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Label } from "../../components/ui/label";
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
import { Bell, FileText, CreditCard, MessageSquare, Calendar, TrendingUp, Users, BookOpen, Home, LogOut, Trophy, Download, Star, Award, Mail, Phone, Clock, CheckCircle, IndianRupee } from "lucide-react";
import { toast } from "sonner";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { motion } from "motion/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";

// Mock Data
const studentInfo = {
  name: "Aarav Sharma",
  class: "10-A",
  rollNo: "15",
  admissionNo: "STU12345",
  section: "A",
  parentName: "Mr. Rajesh Sharma",
  overallPercentage: 88.5,
  classRank: 5,
  totalStudents: 50,
};

const stats = [
  { title: "Overall Score", value: "88.5%", icon: Bell, color: "bg-blue-500", trend: "+2.5%", up: true },
  { title: "Class Rank", value: "5/50", icon: FileText, color: "bg-yellow-500", trend: "↑ 2", up: true },
  { title: "Attendance", value: "94%", icon: Calendar, color: "bg-green-500", trend: "+1%", up: true },
  { title: "Homework", value: "92%", icon: BookOpen, color: "bg-purple-500", trend: "+3%", up: true },
];

const performanceData = [
  { month: "Sep", score: 82, attendance: 92 },
  { month: "Oct", score: 85, attendance: 94 },
  { month: "Nov", score: 83, attendance: 89 },
  { month: "Dec", score: 87, attendance: 91 },
  { month: "Jan", score: 89, attendance: 95 },
  { month: "Feb", score: 88, attendance: 94 },
];

const subjectPerformance = [
  { subject: "Math", score: 92, fullMarks: 100, teacher: "Mrs. Sharma", rank: 3 },
  { subject: "Science", score: 88, fullMarks: 100, teacher: "Mr. Kumar", rank: 5 },
  { subject: "English", score: 85, fullMarks: 100, teacher: "Ms. Patel", rank: 8 },
  { subject: "Social", score: 90, fullMarks: 100, teacher: "Mr. Singh", rank: 4 },
  { subject: "Hindi", score: 87, fullMarks: 100, teacher: "Mrs. Verma", rank: 6 },
];

const radarData = [
  { subject: "Math", score: 92 },
  { subject: "Science", score: 88 },
  { subject: "English", score: 85 },
  { subject: "Social", score: 90 },
  { subject: "Hindi", score: 87 },
];

const classRanking = [
  { rank: 1, name: "Vihaan Kumar", score: 95.2 },
  { rank: 2, name: "Ananya Singh", score: 92.8 },
  { rank: 3, name: "Diya Patel", score: 91.5 },
  { rank: 4, name: "Reyansh Joshi", score: 90.3 },
  { rank: 5, name: "Aarav Sharma", score: 88.5, highlight: true },
  { rank: 6, name: "Isha Verma", score: 87.2 },
  { rank: 7, name: "Arjun Reddy", score: 85.9 },
];

const teacherList = [
  { name: "Mrs. Priya Sharma", subject: "Mathematics", email: "priya.sharma@school.edu", phone: "+91 98765 43210", experience: "15 years" },
  { name: "Mr. Vikram Kumar", subject: "Science", email: "vikram.kumar@school.edu", phone: "+91 98765 43211", experience: "12 years" },
  { name: "Ms. Anjali Patel", subject: "English", email: "anjali.patel@school.edu", phone: "+91 98765 43212", experience: "10 years" },
  { name: "Mr. Rajesh Singh", subject: "Social Studies", email: "rajesh.singh@school.edu", phone: "+91 98765 43213", experience: "18 years" },
  { name: "Mrs. Sunita Verma", subject: "Hindi", email: "sunita.verma@school.edu", phone: "+91 98765 43214", experience: "14 years" },
];

const homeworkData = [
  { subject: "Mathematics", assigned: 48, completed: 45, percentage: 94 },
  { subject: "Science", assigned: 42, completed: 40, percentage: 95 },
  { subject: "English", assigned: 38, completed: 33, percentage: 87 },
  { subject: "Social Studies", assigned: 35, completed: 32, percentage: 91 },
  { subject: "Hindi", assigned: 40, completed: 37, percentage: 93 },
];

const attendanceRecord = [
  { month: "September", present: 22, absent: 1, leaves: 0, total: 23, percentage: 96 },
  { month: "October", present: 24, absent: 0, leaves: 0, total: 24, percentage: 100 },
  { month: "November", present: 20, absent: 2, leaves: 0, total: 22, percentage: 91 },
  { month: "December", present: 21, absent: 1, leaves: 0, total: 22, percentage: 95 },
  { month: "January", present: 23, absent: 1, leaves: 0, total: 24, percentage: 96 },
  { month: "February", present: 22, absent: 0, leaves: 0, total: 22, percentage: 100 },
];

const feeDetails = {
  totalFees: 125000,
  paidFees: 85000,
  pendingFees: 40000,
  dueDate: "2026-03-15",
  installments: [
    { name: "1st Installment", amount: 35000, status: "paid", date: "2025-06-10" },
    { name: "2nd Installment", amount: 35000, status: "paid", date: "2025-09-15" },
    { name: "3rd Installment", amount: 15000, status: "paid", date: "2025-12-20" },
    { name: "4th Installment", amount: 40000, status: "pending", date: "2026-03-15" },
  ],
};

const notifications = [
  { id: 1, title: "Parent-Teacher Meeting", message: "Scheduled for March 5, 2026", type: "event", time: "2h ago", unread: true },
  { id: 2, title: "Fee Payment Reminder", message: "Last installment due on March 15", type: "payment", time: "5h ago", unread: true },
  { id: 3, title: "Exam Schedule Released", message: "Final exams from March 20-30", type: "exam", time: "1d ago", unread: false },
  { id: 4, title: "Sports Day Event", message: "Annual sports day on March 10", type: "event", time: "2d ago", unread: false },
  { id: 5, title: "Holiday Notice", message: "School closed on March 8 (Holi)", type: "holiday", time: "3d ago", unread: false },
];

const COLORS = ["#06B6D4", "#0F172A", "#10B981", "#F59E0B", "#EF4444"];

export default function ParentDashboard() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(notifications.filter(n => n.unread).length);

  const navigate = useNavigate();
  const { setUserRole, logout } = useAuth();

  const { isLoading, error, hasPermission } = useModuleStates();

  // Auto-login as parent when visiting parent dashboard
  useEffect(() => {
    setUserRole('parent');
  }, [setUserRole]);

  const handleFeedbackSubmit = () => {
    toast.success("Feedback submitted successfully!");
    setFeedbackOpen(false);
  };

  const handlePayment = () => {
    toast.success("Payment initiated! Redirecting to payment gateway...");
    setPaymentOpen(false);
  };

  const markAllRead = () => {
    setUnreadCount(0);
    toast.success("All notifications marked as read");
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-6 sticky top-0 z-50 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Parent Portal</h1>
                  <p className="text-primary-foreground/80 text-sm">Welcome, {studentInfo.parentName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/">
                  <Button variant="secondary" size="sm" className="gap-2 text-primary">
                    <Home className="h-4 w-4" />
                    <span className="hidden sm:inline">Home</span>
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative text-primary-foreground hover:bg-white/20"
                  onClick={() => setNotificationOpen(true)}
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-primary-foreground hover:bg-white/20">
                      <Users className="h-5 w-5 mr-2" />
                      Account
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                    <DropdownMenuItem>Change Password</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {/* Student Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
                      {studentInfo.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{studentInfo.name}</h2>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge variant="secondary">Class {studentInfo.class}</Badge>
                        <Badge variant="outline">Roll No: {studentInfo.rollNo}</Badge>
                        <Badge variant="outline">Adm No: {studentInfo.admissionNo}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <Trophy className="h-6 w-6 text-yellow-500" />
                      <span className="text-3xl font-bold">{studentInfo.overallPercentage}%</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Rank {studentInfo.classRank} of {studentInfo.totalStudents}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${stat.color}`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                      <Badge variant={stat.up ? "default" : "destructive"} className="text-xs">
                        {stat.trend}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
              <TabsTrigger value="teachers">Teachers</TabsTrigger>
              <TabsTrigger value="homework">Homework</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="fees">Fees</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={2} name="Score %" />
                        <Line type="monotone" dataKey="attendance" stroke="#10B981" strokeWidth={2} name="Attendance %" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Subject Performance Radar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} />
                        <Radar name="Score" dataKey="score" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Class Ranking</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {classRanking.map((student) => (
                      <div
                        key={student.rank}
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          student.highlight
                            ? "bg-primary/10 border-2 border-primary"
                            : "bg-secondary"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex items-center justify-center w-10 h-10 rounded-full ${
                              student.rank === 1
                                ? "bg-yellow-500 text-white"
                                : student.rank === 2
                                ? "bg-gray-400 text-white"
                                : student.rank === 3
                                ? "bg-orange-500 text-white"
                                : "bg-secondary"
                            }`}
                          >
                            <span className="font-bold">{student.rank}</span>
                          </div>
                          <div>
                            <p className={`font-medium ${student.highlight ? "font-bold" : ""}`}>
                              {student.name}
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-lg">
                          {student.score}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Results Tab */}
            <TabsContent value="results" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Subject-wise Performance</CardTitle>
                    <Button size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download Report Card
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Full Marks</TableHead>
                        <TableHead>Percentage</TableHead>
                        <TableHead>Class Rank</TableHead>
                        <TableHead>Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subjectPerformance.map((subject) => (
                        <TableRow key={subject.subject}>
                          <TableCell className="font-medium">{subject.subject}</TableCell>
                          <TableCell>{subject.score}</TableCell>
                          <TableCell>{subject.fullMarks}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={(subject.score / subject.fullMarks) * 100} className="w-20" />
                              <span>{((subject.score / subject.fullMarks) * 100).toFixed(0)}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">#{subject.rank}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                subject.score >= 90
                                  ? "default"
                                  : subject.score >= 75
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {subject.score >= 90 ? "A+" : subject.score >= 75 ? "A" : "B"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject Performance Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={subjectPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="subject" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="score" fill="#06B6D4" name="Score" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Teachers Tab */}
            <TabsContent value="teachers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Teacher List</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {teacherList.map((teacher, idx) => (
                      <Card key={idx}>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
                              {teacher.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{teacher.name}</h3>
                              <Badge variant="secondary" className="mb-2">
                                {teacher.subject}
                              </Badge>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4" />
                                  <span>{teacher.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="h-4 w-4" />
                                  <span>{teacher.phone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Award className="h-4 w-4" />
                                  <span>{teacher.experience} experience</span>
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="mt-3 w-full">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Send Message
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Homework Tab */}
            <TabsContent value="homework" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Homework Completion Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {homeworkData.map((subject) => (
                      <div key={subject.subject} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{subject.subject}</p>
                            <p className="text-sm text-muted-foreground">
                              {subject.completed} of {subject.assigned} completed
                            </p>
                          </div>
                          <Badge
                            variant={
                              subject.percentage >= 90
                                ? "default"
                                : subject.percentage >= 75
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {subject.percentage}%
                          </Badge>
                        </div>
                        <Progress value={subject.percentage} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Homework Completion Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={homeworkData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="subject" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="completed" fill="#10B981" name="Completed" />
                      <Bar dataKey="assigned" fill="#94A3B8" name="Total Assigned" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Attendance Tab */}
            <TabsContent value="attendance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Attendance Record</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead>Present</TableHead>
                        <TableHead>Absent</TableHead>
                        <TableHead>Leaves</TableHead>
                        <TableHead>Total Days</TableHead>
                        <TableHead>Percentage</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {attendanceRecord.map((record) => (
                        <TableRow key={record.month}>
                          <TableCell className="font-medium">{record.month}</TableCell>
                          <TableCell>
                            <Badge variant="default" className="bg-green-500">
                              {record.present}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="destructive">{record.absent}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{record.leaves}</Badge>
                          </TableCell>
                          <TableCell>{record.total}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={record.percentage} className="w-20" />
                              <span className="font-semibold">{record.percentage}%</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Attendance Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={attendanceRecord}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="percentage" stroke="#10B981" strokeWidth={2} name="Attendance %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Fees Tab */}
            <TabsContent value="fees" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                          Total Fees
                        </p>
                        <h3 className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                          ₹{feeDetails.totalFees.toLocaleString()}
                        </h3>
                      </div>
                      <IndianRupee className="h-12 w-12 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-700 dark:text-green-300">
                          Paid Fees
                        </p>
                        <h3 className="text-3xl font-bold text-green-900 dark:text-green-100">
                          ₹{feeDetails.paidFees.toLocaleString()}
                        </h3>
                      </div>
                      <CheckCircle className="h-12 w-12 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-orange-700 dark:text-orange-300">
                          Pending Fees
                        </p>
                        <h3 className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                          ₹{feeDetails.pendingFees.toLocaleString()}
                        </h3>
                        <p className="text-xs text-orange-600 mt-1">Due: {feeDetails.dueDate}</p>
                      </div>
                      <Clock className="h-12 w-12 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Payment History</CardTitle>
                    <Button onClick={() => setPaymentOpen(true)}>
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pay Now
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Installment</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Payment Date</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {feeDetails.installments.map((installment, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">{installment.name}</TableCell>
                          <TableCell>₹{installment.amount.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge
                              variant={installment.status === "paid" ? "default" : "destructive"}
                            >
                              {installment.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{installment.date}</TableCell>
                          <TableCell>
                            {installment.status === "paid" ? (
                              <Button size="sm" variant="outline">
                                <Download className="h-3 w-3 mr-1" />
                                Receipt
                              </Button>
                            ) : (
                              <Button size="sm" onClick={() => setPaymentOpen(true)}>
                                Pay Now
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fee Payment Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overall Progress</span>
                      <span className="text-sm font-semibold">
                        {((feeDetails.paidFees / feeDetails.totalFees) * 100).toFixed(0)}%
                      </span>
                    </div>
                    <Progress value={(feeDetails.paidFees / feeDetails.totalFees) * 100} />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Feedback Tab */}
            <TabsContent value="feedback" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Submit Feedback</CardTitle>
                  <CardDescription>
                    Share your thoughts about your child's education and school experience
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => setFeedbackOpen(true)} className="w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Write Feedback
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Previous Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        date: "2026-02-15",
                        subject: "Teaching Methods",
                        status: "Acknowledged",
                        rating: 4,
                      },
                      {
                        date: "2026-01-20",
                        subject: "Homework Load",
                        status: "Resolved",
                        rating: 5,
                      },
                      {
                        date: "2025-12-10",
                        subject: "Facility Improvement",
                        status: "In Progress",
                        rating: 3,
                      },
                    ].map((feedback, idx) => (
                      <Card key={idx}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold">{feedback.subject}</h4>
                              <p className="text-sm text-muted-foreground">{feedback.date}</p>
                            </div>
                            <div className="text-right">
                              <Badge variant="secondary">{feedback.status}</Badge>
                              <div className="flex items-center gap-1 mt-2">
                                {[...Array(feedback.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Feedback Dialog */}
          <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Submit Feedback</DialogTitle>
                <DialogDescription>
                  Your feedback helps us improve the educational experience
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Feedback Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teaching">Teaching Quality</SelectItem>
                      <SelectItem value="homework">Homework & Assignments</SelectItem>
                      <SelectItem value="facilities">School Facilities</SelectItem>
                      <SelectItem value="communication">Communication</SelectItem>
                      <SelectItem value="events">Events & Activities</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Subject (Optional)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subjects</SelectItem>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="science">Science</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Rating</Label>
                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <Button key={rating} variant="outline" size="sm">
                        <Star className="h-4 w-4" />
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Your Feedback</Label>
                  <Textarea placeholder="Please share your thoughts..." rows={5} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setFeedbackOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleFeedbackSubmit}>Submit Feedback</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Payment Dialog */}
          <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Make Payment</DialogTitle>
                <DialogDescription>Complete your fee payment securely</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-secondary p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Pending Amount:</span>
                    <span className="text-2xl font-bold">
                      ₹{feeDetails.pendingFees.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Due Date: {feeDetails.dueDate}</p>
                </div>
                <div>
                  <Label>Payment Method</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="netbanking">Net Banking</SelectItem>
                      <SelectItem value="wallet">Wallet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Amount to Pay</Label>
                  <Input type="number" placeholder="Enter amount" defaultValue={feeDetails.pendingFees} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setPaymentOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handlePayment}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Proceed to Pay
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Notifications Dialog */}
          <Dialog open={notificationOpen} onOpenChange={setNotificationOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle>Notifications</DialogTitle>
                  <Button size="sm" variant="outline" onClick={markAllRead}>
                    Mark All Read
                  </Button>
                </div>
              </DialogHeader>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <Card key={notification.id} className={notification.unread ? "border-primary" : ""}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            notification.type === "event"
                              ? "bg-blue-100 text-blue-600 dark:bg-blue-950"
                              : notification.type === "payment"
                              ? "bg-orange-100 text-orange-600 dark:bg-orange-950"
                              : notification.type === "exam"
                              ? "bg-purple-100 text-purple-600 dark:bg-purple-950"
                              : "bg-green-100 text-green-600 dark:bg-green-950"
                          }`}
                        >
                          <Bell className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold">{notification.title}</h4>
                              <p className="text-sm text-muted-foreground">{notification.message}</p>
                            </div>
                            {notification.unread && (
                              <div className="w-2 h-2 rounded-full bg-primary" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </ModuleWrapper>
  );
}