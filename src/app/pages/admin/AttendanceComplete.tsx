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
import { Checkbox } from "../../components/ui/checkbox";
import {
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Download,
  Filter,
  Search,
  UserCheck,
  AlertCircle,
  FileText,
  BarChart3,
  Shield,
  Loader2,
  Plus,
  Eye,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

interface Student {
  id: string;
  rollNo: string;
  name: string;
  class: string;
  section: string;
  photo?: string;
}

interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: "present" | "absent" | "late" | "half-day";
  remarks?: string;
}

interface ClassAttendance {
  class: string;
  date: string;
  totalStudents: number;
  present: number;
  absent: number;
  late: number;
  halfDay: number;
  percentage: number;
}

const mockStudents: Student[] = [
  { id: "1", rollNo: "001", name: "Aarav Sharma", class: "10", section: "A" },
  { id: "2", rollNo: "002", name: "Diya Patel", class: "10", section: "A" },
  { id: "3", rollNo: "003", name: "Reyansh Joshi", class: "10", section: "A" },
  { id: "4", rollNo: "004", name: "Ananya Singh", class: "10", section: "A" },
  { id: "5", rollNo: "005", name: "Vihaan Gupta", class: "10", section: "A" },
  { id: "6", rollNo: "006", name: "Saanvi Verma", class: "10", section: "A" },
  { id: "7", rollNo: "007", name: "Arjun Reddy", class: "10", section: "A" },
  { id: "8", rollNo: "008", name: "Ishika Kapoor", class: "10", section: "A" },
];

const mockClassAttendance: ClassAttendance[] = [
  {
    class: "10-A",
    date: "2026-02-28",
    totalStudents: 35,
    present: 32,
    absent: 2,
    late: 1,
    halfDay: 0,
    percentage: 91.4,
  },
  {
    class: "10-B",
    date: "2026-02-28",
    totalStudents: 33,
    present: 30,
    absent: 3,
    late: 0,
    halfDay: 0,
    percentage: 90.9,
  },
];

export default function AttendanceComplete() {
  const [students] = useState(mockStudents);
  const [classAttendance, setClassAttendance] = useState(mockClassAttendance);
  const [attendanceRecords, setAttendanceRecords] = useState<Map<string, "present" | "absent" | "late" | "half-day">>(new Map());
  
  // States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(true);
  
  const [activeTab, setActiveTab] = useState("mark");
  const [selectedClass, setSelectedClass] = useState("10");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [reportOpen, setReportOpen] = useState(false);

  // Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading attendance data...</p>
        </div>
      </div>
    );
  }

  // Permission Denied
  if (!hasPermission) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <Shield className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
          <p className="text-sm text-muted-foreground mb-4">
            You don't have permission to manage attendance.
          </p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Error Loading Data</h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  const filteredStudents = students.filter(
    (student) =>
      student.class === selectedClass &&
      student.section === selectedSection &&
      (searchQuery === "" ||
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNo.includes(searchQuery))
  );

  const handleMarkAttendance = (studentId: string, status: "present" | "absent" | "late" | "half-day") => {
    const newRecords = new Map(attendanceRecords);
    newRecords.set(studentId, status);
    setAttendanceRecords(newRecords);
  };

  const handleMarkAllPresent = () => {
    const newRecords = new Map<string, "present" | "absent" | "late" | "half-day">();
    filteredStudents.forEach((student) => {
      newRecords.set(student.id, "present");
    });
    setAttendanceRecords(newRecords);
    toast.success("All students marked present");
  };

  const handleSubmitAttendance = () => {
    if (attendanceRecords.size === 0) {
      toast.error("Please mark attendance for at least one student");
      return;
    }
    toast.success(`Attendance submitted for ${attendanceRecords.size} students`);
    setAttendanceRecords(new Map());
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-green-100 text-green-700">Present</Badge>;
      case "absent":
        return <Badge className="bg-red-100 text-red-700">Absent</Badge>;
      case "late":
        return <Badge className="bg-orange-100 text-orange-700">Late</Badge>;
      case "half-day":
        return <Badge className="bg-blue-100 text-blue-700">Half Day</Badge>;
      default:
        return <Badge variant="outline">Not Marked</Badge>;
    }
  };

  const getAttendancePercentage = () => {
    const todayAttendance = classAttendance.find(
      (ca) => ca.class === `${selectedClass}-${selectedSection}` && ca.date === selectedDate
    );
    return todayAttendance?.percentage || 0;
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <UserCheck className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Attendance Management</h1>
                <p className="text-muted-foreground">
                  Mark, track, and analyze student attendance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setReportOpen(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
              <Button variant="outline" onClick={() => toast.success("Exported!")}>
                <Download className="h-4 w-4 mr-2" />
                Export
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
                  <p className="text-sm text-muted-foreground mb-1">Today's Classes</p>
                  <p className="text-2xl font-bold">{classAttendance.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg Attendance</p>
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round(
                      classAttendance.reduce((sum, ca) => sum + ca.percentage, 0) /
                        classAttendance.length
                    )}
                    %
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Present Today</p>
                  <p className="text-2xl font-bold">
                    {classAttendance.reduce((sum, ca) => sum + ca.present, 0)}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Absent Today</p>
                  <p className="text-2xl font-bold text-red-600">
                    {classAttendance.reduce((sum, ca) => sum + ca.absent, 0)}
                  </p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Class" />
                </SelectTrigger>
                <SelectContent>
                  {["9", "10", "11", "12"].map((cls) => (
                    <SelectItem key={cls} value={cls}>
                      Class {cls}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedSection} onValueChange={setSelectedSection}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Section" />
                </SelectTrigger>
                <SelectContent>
                  {["A", "B", "C"].map((sec) => (
                    <SelectItem key={sec} value={sec}>
                      Section {sec}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              <Button onClick={handleMarkAllPresent} variant="outline">
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Present
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
            <TabsTrigger value="view">View Records</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="defaulters">Defaulters</TabsTrigger>
          </TabsList>

          {/* Mark Attendance Tab */}
          <TabsContent value="mark">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    Class {selectedClass}-{selectedSection} - {selectedDate}
                  </CardTitle>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {filteredStudents.length} Students
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {filteredStudents.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Students Found</h3>
                    <p className="text-sm text-muted-foreground">
                      {searchQuery
                        ? "No students match your search"
                        : "Select a class and section to view students"}
                    </p>
                  </div>
                ) : (
                  <>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[80px]">Roll No</TableHead>
                          <TableHead>Student Name</TableHead>
                          <TableHead>Class</TableHead>
                          <TableHead>Current Status</TableHead>
                          <TableHead>Mark As</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredStudents.map((student) => (
                          <TableRow key={student.id}>
                            <TableCell className="font-mono font-semibold">
                              {student.rollNo}
                            </TableCell>
                            <TableCell className="font-medium">{student.name}</TableCell>
                            <TableCell>
                              {student.class}-{student.section}
                            </TableCell>
                            <TableCell>
                              {getStatusBadge(attendanceRecords.get(student.id) || "")}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant={
                                    attendanceRecords.get(student.id) === "present"
                                      ? "default"
                                      : "outline"
                                  }
                                  onClick={() => handleMarkAttendance(student.id, "present")}
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant={
                                    attendanceRecords.get(student.id) === "absent"
                                      ? "destructive"
                                      : "outline"
                                  }
                                  onClick={() => handleMarkAttendance(student.id, "absent")}
                                >
                                  <XCircle className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant={
                                    attendanceRecords.get(student.id) === "late"
                                      ? "secondary"
                                      : "outline"
                                  }
                                  onClick={() => handleMarkAttendance(student.id, "late")}
                                >
                                  <Clock className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>

                    <div className="mt-6 flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {attendanceRecords.size} of {filteredStudents.length} students marked
                      </div>
                      <Button
                        onClick={handleSubmitAttendance}
                        disabled={attendanceRecords.size === 0}
                      >
                        Submit Attendance
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* View Records Tab */}
          <TabsContent value="view">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Records</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Present</TableHead>
                      <TableHead>Absent</TableHead>
                      <TableHead>Late</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {classAttendance.map((ca) => (
                      <TableRow key={`${ca.class}-${ca.date}`}>
                        <TableCell className="font-medium">{ca.class}</TableCell>
                        <TableCell>{ca.date}</TableCell>
                        <TableCell>{ca.totalStudents}</TableCell>
                        <TableCell className="text-green-600 font-semibold">
                          {ca.present}
                        </TableCell>
                        <TableCell className="text-red-600 font-semibold">
                          {ca.absent}
                        </TableCell>
                        <TableCell className="text-orange-600 font-semibold">
                          {ca.late}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-muted rounded-full h-2">
                              <div
                                className="bg-green-500 h-2 rounded-full"
                                style={{ width: `${ca.percentage}%` }}
                              />
                            </div>
                            <span className="font-semibold">{ca.percentage}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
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
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Analytics charts will be displayed here
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Class-wise Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {classAttendance.map((ca) => (
                      <div key={ca.class}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{ca.class}</span>
                          <span className="text-sm font-semibold">{ca.percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${ca.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Defaulters Tab */}
          <TabsContent value="defaulters">
            <Card>
              <CardHeader>
                <CardTitle>Low Attendance Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <AlertCircle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Defaulters</h3>
                  <p className="text-sm text-muted-foreground">
                    All students have good attendance (above 75%)
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
