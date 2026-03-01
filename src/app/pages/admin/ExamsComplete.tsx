import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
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
  BookOpen,
  Plus,
  Calendar,
  Download,
  Printer,
  Users,
  ClipboardList,
  FileText,
  Award,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  Loader2,
  AlertCircle,
  BarChart3,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

interface Exam {
  id: string;
  name: string;
  type: "Mid Term" | "Final" | "Unit Test" | "Mock Test";
  class: string;
  startDate: string;
  endDate: string;
  subjects: number;
  students: number;
  status: "Scheduled" | "Ongoing" | "Completed" | "Cancelled";
  totalMarks: number;
  passingMarks: number;
}

interface ExamSchedule {
  id: string;
  examId: string;
  date: string;
  subject: string;
  time: string;
  duration: number;
  room: string;
  invigilators: string[];
  totalMarks: number;
}

interface HallTicket {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  class: string;
  examName: string;
  generated: boolean;
  downloadedAt?: string;
}

const mockExams: Exam[] = [
  {
    id: "1",
    name: "Mid Term Examination 2026",
    type: "Mid Term",
    class: "12",
    startDate: "2026-03-10",
    endDate: "2026-03-20",
    subjects: 6,
    students: 250,
    status: "Scheduled",
    totalMarks: 600,
    passingMarks: 240,
  },
  {
    id: "2",
    name: "Final Examination 2026",
    type: "Final",
    class: "11",
    startDate: "2026-04-01",
    endDate: "2026-04-15",
    subjects: 6,
    students: 280,
    status: "Scheduled",
    totalMarks: 600,
    passingMarks: 240,
  },
  {
    id: "3",
    name: "Unit Test 2",
    type: "Unit Test",
    class: "10",
    startDate: "2026-03-05",
    endDate: "2026-03-08",
    subjects: 5,
    students: 300,
    status: "Ongoing",
    totalMarks: 500,
    passingMarks: 200,
  },
];

const mockSchedule: ExamSchedule[] = [
  {
    id: "1",
    examId: "1",
    date: "2026-03-10",
    subject: "Mathematics",
    time: "09:00 AM",
    duration: 180,
    room: "Room 101-105",
    invigilators: ["Mr. Sharma", "Mrs. Patel"],
    totalMarks: 100,
  },
  {
    id: "2",
    examId: "1",
    date: "2026-03-12",
    subject: "Physics",
    time: "09:00 AM",
    duration: 180,
    room: "Room 101-105",
    invigilators: ["Dr. Kumar", "Ms. Singh"],
    totalMarks: 100,
  },
];

export default function ExamsComplete() {
  const [exams, setExams] = useState(mockExams);
  const [schedule, setSchedule] = useState(mockSchedule);
  
  // States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(true);
  
  const [activeTab, setActiveTab] = useState("exams");
  const [searchQuery, setSearchQuery] = useState("");
  const [createExamOpen, setCreateExamOpen] = useState(false);
  const [hallTicketOpen, setHallTicketOpen] = useState(false);
  const [seatingOpen, setSeatingOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);

  const [newExam, setNewExam] = useState({
    name: "",
    type: "Mid Term" as const,
    class: "",
    startDate: "",
    endDate: "",
    totalMarks: "",
    passingMarks: "",
  });

  // Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading examination data...</p>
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
            You don't have permission to manage examinations.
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

  const filteredExams = exams.filter(
    (exam) =>
      searchQuery === "" ||
      exam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.class.includes(searchQuery)
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Scheduled":
        return <Badge className="bg-blue-100 text-blue-700">Scheduled</Badge>;
      case "Ongoing":
        return <Badge className="bg-green-100 text-green-700">Ongoing</Badge>;
      case "Completed":
        return <Badge className="bg-gray-100 text-gray-700">Completed</Badge>;
      case "Cancelled":
        return <Badge className="bg-red-100 text-red-700">Cancelled</Badge>;
      default:
        return null;
    }
  };

  const handleCreateExam = () => {
    if (!newExam.name || !newExam.class || !newExam.startDate || !newExam.endDate) {
      toast.error("Please fill all required fields");
      return;
    }
    setExams([
      ...exams,
      {
        id: Date.now().toString(),
        ...newExam,
        subjects: 0,
        students: 0,
        status: "Scheduled",
        totalMarks: parseInt(newExam.totalMarks) || 0,
        passingMarks: parseInt(newExam.passingMarks) || 0,
      },
    ]);
    setCreateExamOpen(false);
    setNewExam({
      name: "",
      type: "Mid Term",
      class: "",
      startDate: "",
      endDate: "",
      totalMarks: "",
      passingMarks: "",
    });
    toast.success("Exam created successfully");
  };

  const upcomingExams = exams.filter(
    (e) => e.status === "Scheduled" || e.status === "Ongoing"
  ).length;
  const totalStudents = exams.reduce((sum, e) => sum + e.students, 0);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Examination Management</h1>
                <p className="text-muted-foreground">
                  Schedule, conduct, and manage all examinations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setHallTicketOpen(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Hall Tickets
              </Button>
              <Button variant="outline" onClick={() => toast.success("Report exported!")}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setCreateExamOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Exam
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
                  <p className="text-sm text-muted-foreground mb-1">Upcoming Exams</p>
                  <p className="text-2xl font-bold">{upcomingExams}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Hall Tickets</p>
                  <p className="text-2xl font-bold">{totalStudents}</p>
                </div>
                <FileText className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Exam Rooms</p>
                  <p className="text-2xl font-bold">28</p>
                </div>
                <ClipboardList className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Invigilators</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
                <Users className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search exams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="exams">Exams</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="seating">Seating Plan</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Exams Tab */}
          <TabsContent value="exams">
            <Card>
              <CardHeader>
                <CardTitle>All Examinations ({filteredExams.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {filteredExams.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Exams Found</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {searchQuery
                        ? "No exams match your search criteria"
                        : "Get started by creating your first exam"}
                    </p>
                    {!searchQuery && (
                      <Button onClick={() => setCreateExamOpen(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Create Exam
                      </Button>
                    )}
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exam Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Subjects</TableHead>
                        <TableHead>Students</TableHead>
                        <TableHead>Total Marks</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredExams.map((exam) => (
                        <TableRow key={exam.id}>
                          <TableCell className="font-medium">{exam.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{exam.type}</Badge>
                          </TableCell>
                          <TableCell>Class {exam.class}</TableCell>
                          <TableCell className="text-sm">
                            {exam.startDate} to {exam.endDate}
                          </TableCell>
                          <TableCell>{exam.subjects} subjects</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{exam.students} students</Badge>
                          </TableCell>
                          <TableCell className="font-semibold">{exam.totalMarks}</TableCell>
                          <TableCell>{getStatusBadge(exam.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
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
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Exam Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                {schedule.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Schedule Created</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Create exam schedules with subjects and timings
                    </p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Room</TableHead>
                        <TableHead>Invigilators</TableHead>
                        <TableHead>Marks</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {schedule.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.date}</TableCell>
                          <TableCell>{item.subject}</TableCell>
                          <TableCell>{item.time}</TableCell>
                          <TableCell>{item.duration} mins</TableCell>
                          <TableCell>{item.room}</TableCell>
                          <TableCell className="text-sm">
                            {item.invigilators.join(", ")}
                          </TableCell>
                          <TableCell className="font-semibold">
                            {item.totalMarks}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Seating Plan Tab */}
          <TabsContent value="seating">
            <Card>
              <CardHeader>
                <CardTitle>Seating Arrangement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <ClipboardList className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Seating Plans</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Configure room-wise seating arrangements
                  </p>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Seating Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results">
            <Card>
              <CardHeader>
                <CardTitle>Exam Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Award className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Results Management</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload and manage exam results
                  </p>
                  <Button>
                    <FileText className="h-4 w-4 mr-2" />
                    Upload Results
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Performance analytics and trends
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Pass Percentage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <TrendingUp className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-2xl font-bold mb-2">92.5%</p>
                    <p className="text-sm text-muted-foreground">Overall pass rate</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Create Exam Dialog */}
        <Dialog open={createExamOpen} onOpenChange={setCreateExamOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Examination</DialogTitle>
              <DialogDescription>Add a new exam to the system</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Exam Name *</Label>
                <Input
                  placeholder="Mid Term Examination 2026"
                  value={newExam.name}
                  onChange={(e) => setNewExam({ ...newExam, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Exam Type *</Label>
                  <Select
                    value={newExam.type}
                    onValueChange={(value: any) => setNewExam({ ...newExam, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mid Term">Mid Term</SelectItem>
                      <SelectItem value="Final">Final</SelectItem>
                      <SelectItem value="Unit Test">Unit Test</SelectItem>
                      <SelectItem value="Mock Test">Mock Test</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Class *</Label>
                  <Select
                    value={newExam.class}
                    onValueChange={(value) => setNewExam({ ...newExam, class: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {["9", "10", "11", "12"].map((cls) => (
                        <SelectItem key={cls} value={cls}>
                          Class {cls}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Start Date *</Label>
                  <Input
                    type="date"
                    value={newExam.startDate}
                    onChange={(e) =>
                      setNewExam({ ...newExam, startDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>End Date *</Label>
                  <Input
                    type="date"
                    value={newExam.endDate}
                    onChange={(e) => setNewExam({ ...newExam, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Total Marks</Label>
                  <Input
                    type="number"
                    placeholder="600"
                    value={newExam.totalMarks}
                    onChange={(e) =>
                      setNewExam({ ...newExam, totalMarks: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Passing Marks</Label>
                  <Input
                    type="number"
                    placeholder="240"
                    value={newExam.passingMarks}
                    onChange={(e) =>
                      setNewExam({ ...newExam, passingMarks: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateExamOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateExam}>Create Exam</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Hall Ticket Dialog */}
        <Dialog open={hallTicketOpen} onOpenChange={setHallTicketOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate Hall Tickets</DialogTitle>
              <DialogDescription>
                Create hall tickets for students
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Select Exam</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose exam" />
                  </SelectTrigger>
                  <SelectContent>
                    {exams.map((exam) => (
                      <SelectItem key={exam.id} value={exam.id}>
                        {exam.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Select Class</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose class" />
                  </SelectTrigger>
                  <SelectContent>
                    {["9", "10", "11", "12"].map((cls) => (
                      <SelectItem key={cls} value={cls}>
                        Class {cls}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setHallTicketOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  toast.success("Hall tickets generated!");
                  setHallTicketOpen(false);
                }}
              >
                <Printer className="h-4 w-4 mr-2" />
                Generate & Print
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
