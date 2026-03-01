import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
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
} from "../../components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  Award,
  MessageSquare,
  Search,
  Filter,
  Download,
  BarChart3,
  UserCheck,
  AlertCircle,
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { toast } from "sonner";
import { Link } from "react-router";

// Mock data
const homeworkMismatches = [
  {
    id: 1,
    student: "Aarav Sharma",
    class: "10-A",
    subject: "Mathematics",
    teacher: "Mr. Gupta",
    teacherHW: "Ex 3.1 Q1-10",
    studentEntry: "Ex 3.1 Q1-5",
    status: "partial",
    date: "2026-02-27",
  },
  {
    id: 2,
    student: "Diya Patel",
    class: "9-B",
    subject: "Science",
    teacher: "Ms. Singh",
    teacherHW: "Chapter 5 All Questions",
    studentEntry: "Not Submitted",
    status: "missing",
    date: "2026-02-27",
  },
  {
    id: 3,
    student: "Vihaan Kumar",
    class: "10-A",
    subject: "English",
    teacher: "Mrs. Reddy",
    teacherHW: "Essay Writing",
    studentEntry: "Essay Writing Completed",
    status: "mismatch",
    date: "2026-02-26",
  },
];

const attendanceData = [
  { month: "Sep", present: 92, absent: 8 },
  { month: "Oct", present: 94, absent: 6 },
  { month: "Nov", present: 89, absent: 11 },
  { month: "Dec", present: 91, absent: 9 },
  { month: "Jan", present: 95, absent: 5 },
  { month: "Feb", present: 93, absent: 7 },
];

const studentPerformancePrediction = [
  { student: "Aarav Sharma", current: 85, predicted: 88, trend: "up" },
  { student: "Diya Patel", current: 78, predicted: 82, trend: "up" },
  { student: "Vihaan Kumar", current: 92, predicted: 90, trend: "down" },
  { student: "Ananya Singh", current: 88, predicted: 91, trend: "up" },
  { student: "Reyansh Joshi", current: 75, predicted: 72, trend: "down" },
];

const teacherPerformanceData = [
  { teacher: "Mr. Gupta", completion: 95, avgScore: 87, feedback: 4.5 },
  { teacher: "Ms. Singh", completion: 92, avgScore: 85, feedback: 4.7 },
  { teacher: "Mrs. Reddy", completion: 88, avgScore: 83, feedback: 4.3 },
  { teacher: "Dr. Kumar", completion: 97, avgScore: 89, feedback: 4.8 },
];

const feedbackAnalytics = {
  positive: 456,
  neutral: 123,
  negative: 45,
  avgRating: 4.2,
};

const complaints = [
  {
    id: 1,
    student: "Aarav Sharma",
    parent: "Mr. Sharma",
    subject: "Homework Overload",
    status: "pending",
    priority: "medium",
    date: "2026-02-25",
    description: "Too much homework assigned in Mathematics",
  },
  {
    id: 2,
    student: "Diya Patel",
    parent: "Mrs. Patel",
    subject: "Teacher Behavior",
    status: "resolved",
    priority: "high",
    date: "2026-02-20",
    description: "Complaint regarding classroom management",
  },
  {
    id: 3,
    student: "Vihaan Kumar",
    parent: "Mr. Kumar",
    subject: "Facility Issue",
    status: "in-progress",
    priority: "low",
    date: "2026-02-22",
    description: "Laboratory equipment needs maintenance",
  },
];

const COLORS = ["#06B6D4", "#0F172A", "#64748B", "#F59E0B"];

export default function AdminChildTrack() {
  const [selectedMismatch, setSelectedMismatch] = useState<any>(null);
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);
  const [classFilter, setClassFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMismatches = homeworkMismatches.filter((item) => {
    const matchesClass = classFilter === "all" || item.class === classFilter;
    const matchesSubject = subjectFilter === "all" || item.subject === subjectFilter;
    const matchesSearch = item.student.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesSubject && matchesSearch;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Child Track AI System</h1>
              <p className="text-muted-foreground">
                Monitor homework, attendance, performance predictions & feedback
              </p>
            </div>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 border-red-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-700 dark:text-red-300">
                      HW Mismatches
                    </p>
                    <h3 className="text-3xl font-bold text-red-900 dark:text-red-100">
                      {homeworkMismatches.length}
                    </h3>
                  </div>
                  <AlertTriangle className="h-12 w-12 text-red-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">
                      Avg Attendance
                    </p>
                    <h3 className="text-3xl font-bold text-green-900 dark:text-green-100">
                      92.5%
                    </h3>
                  </div>
                  <UserCheck className="h-12 w-12 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      Feedback Score
                    </p>
                    <h3 className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                      {feedbackAnalytics.avgRating}/5
                    </h3>
                  </div>
                  <MessageSquare className="h-12 w-12 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-700 dark:text-orange-300">
                      Open Complaints
                    </p>
                    <h3 className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                      {complaints.filter(c => c.status === "pending").length}
                    </h3>
                  </div>
                  <AlertCircle className="h-12 w-12 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="mismatches" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="mismatches">HW Mismatches</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
              <TabsTrigger value="teachers">Teachers</TabsTrigger>
              <TabsTrigger value="complaints">Complaints</TabsTrigger>
            </TabsList>

            {/* Homework Mismatches Tab */}
            <TabsContent value="mismatches" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Homework Mismatch Alerts</CardTitle>
                  <div className="flex flex-wrap gap-4 mt-4">
                    <div className="flex-1 min-w-[200px]">
                      <Input
                        placeholder="Search student or subject..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <Select value={classFilter} onValueChange={setClassFilter}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Filter by class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Classes</SelectItem>
                        <SelectItem value="10-A">10-A</SelectItem>
                        <SelectItem value="9-B">9-B</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Filter by subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Subjects</SelectItem>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Science">Science</SelectItem>
                        <SelectItem value="English">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Teacher HW</TableHead>
                        <TableHead>Student Entry</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredMismatches.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.student}</TableCell>
                          <TableCell>{item.class}</TableCell>
                          <TableCell>{item.subject}</TableCell>
                          <TableCell>{item.teacherHW}</TableCell>
                          <TableCell>{item.studentEntry}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                item.status === "missing"
                                  ? "destructive"
                                  : item.status === "partial"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {item.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{item.date}</TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedMismatch(item)}
                            >
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Attendance Tab */}
            <TabsContent value="attendance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>School-wide Attendance Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={attendanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="present" fill="#06B6D4" name="Present %" />
                      <Bar dataKey="absent" fill="#EF4444" name="Absent %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Predictions Tab */}
            <TabsContent value="predictions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Performance Predictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Current Score</TableHead>
                        <TableHead>Predicted Score</TableHead>
                        <TableHead>Trend</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {studentPerformancePrediction.map((student, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">{student.student}</TableCell>
                          <TableCell>{student.current}%</TableCell>
                          <TableCell>{student.predicted}%</TableCell>
                          <TableCell>
                            {student.trend === "up" ? (
                              <div className="flex items-center text-green-600">
                                <TrendingUp className="h-4 w-4 mr-1" />
                                Improving
                              </div>
                            ) : (
                              <div className="flex items-center text-red-600">
                                <TrendingDown className="h-4 w-4 mr-1" />
                                Declining
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              View Graph
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Teachers Tab */}
            <TabsContent value="teachers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Performance Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Teacher Name</TableHead>
                        <TableHead>HW Completion %</TableHead>
                        <TableHead>Avg Student Score</TableHead>
                        <TableHead>Feedback Rating</TableHead>
                        <TableHead>Performance</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {teacherPerformanceData.map((teacher, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">{teacher.teacher}</TableCell>
                          <TableCell>{teacher.completion}%</TableCell>
                          <TableCell>{teacher.avgScore}%</TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <Award className="h-4 w-4 mr-1 text-yellow-500" />
                              {teacher.feedback}/5
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                teacher.completion >= 95
                                  ? "default"
                                  : teacher.completion >= 90
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {teacher.completion >= 95
                                ? "Excellent"
                                : teacher.completion >= 90
                                ? "Good"
                                : "Average"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-4">Feedback Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Positive", value: feedbackAnalytics.positive },
                            { name: "Neutral", value: feedbackAnalytics.neutral },
                            { name: "Negative", value: feedbackAnalytics.negative },
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name}: ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {[0, 1, 2].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Complaints Tab */}
            <TabsContent value="complaints" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Complaint Management Panel</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Parent</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {complaints.map((complaint) => (
                        <TableRow key={complaint.id}>
                          <TableCell className="font-medium">{complaint.student}</TableCell>
                          <TableCell>{complaint.parent}</TableCell>
                          <TableCell>{complaint.subject}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                complaint.priority === "high"
                                  ? "destructive"
                                  : complaint.priority === "medium"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {complaint.priority}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                complaint.status === "resolved"
                                  ? "default"
                                  : complaint.status === "in-progress"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {complaint.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{complaint.date}</TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedComplaint(complaint)}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Mismatch Details Dialog */}
          <Dialog open={!!selectedMismatch} onOpenChange={() => setSelectedMismatch(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Homework Mismatch Details</DialogTitle>
              </DialogHeader>
              {selectedMismatch && (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Student</p>
                    <p className="text-lg font-semibold">{selectedMismatch.student}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Class & Subject</p>
                    <p className="text-lg">
                      {selectedMismatch.class} - {selectedMismatch.subject}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Teacher</p>
                    <p className="text-lg">{selectedMismatch.teacher}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Teacher HW</p>
                      <p className="text-sm">{selectedMismatch.teacherHW}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Student Entry</p>
                      <p className="text-sm">{selectedMismatch.studentEntry}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">Send Reminder</Button>
                    <Button variant="outline" className="flex-1">Mark Resolved</Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Complaint Details Dialog */}
          <Dialog open={!!selectedComplaint} onOpenChange={() => setSelectedComplaint(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Complaint Details</DialogTitle>
              </DialogHeader>
              {selectedComplaint && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Student</p>
                      <p className="text-lg">{selectedComplaint.student}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Parent</p>
                      <p className="text-lg">{selectedComplaint.parent}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Subject</p>
                    <p className="text-lg font-semibold">{selectedComplaint.subject}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Description</p>
                    <p className="text-sm">{selectedComplaint.description}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Priority</p>
                      <Badge
                        variant={
                          selectedComplaint.priority === "high"
                            ? "destructive"
                            : selectedComplaint.priority === "medium"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {selectedComplaint.priority}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Status</p>
                      <Badge>{selectedComplaint.status}</Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Date</p>
                      <p className="text-sm">{selectedComplaint.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1">Update Status</Button>
                    <Button variant="outline" className="flex-1">Add Note</Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
    </AdminLayout>
  );
}