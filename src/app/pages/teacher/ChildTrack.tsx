import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Textarea } from "../../components/ui/textarea";
import { Slider } from "../../components/ui/slider";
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
import {
  BookOpen,
  CheckCircle,
  Star,
  Users,
  Plus,
  Edit,
  Trash2,
  Upload,
  FileText,
  Calendar,
  MessageSquare,
  Eye,
  Download,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Link } from "react-router";

// Types
interface SyllabusItem {
  id: number;
  subject: string;
  chapter: string;
  topics: string[];
  completion: number;
  startDate: string;
  endDate: string;
}

interface HomeworkItem {
  id: number;
  date: string;
  subject: string;
  topic: string;
  homework: string;
  class: string;
  submitted: number;
  total: number;
  dueDate: string;
}

interface StudentRating {
  id: number;
  name: string;
  rollNo: string;
  class: string;
  homework: number;
  classwork: number;
  behavior: number;
  participation: number;
  overall: number;
  lastUpdated: string;
}

interface Report {
  id: number;
  title: string;
  type: string;
  date: string;
  period: string;
}

export default function TeacherChildTrack() {
  // State Management
  const [syllabus, setSyllabus] = useState<SyllabusItem[]>([
    {
      id: 1,
      subject: "Mathematics",
      chapter: "Algebra",
      topics: ["Linear Equations", "Quadratic Equations", "Polynomials"],
      completion: 75,
      startDate: "2026-01-15",
      endDate: "2026-02-15",
    },
    {
      id: 2,
      subject: "Mathematics",
      chapter: "Geometry",
      topics: ["Triangles", "Circles", "Constructions"],
      completion: 60,
      startDate: "2026-02-16",
      endDate: "2026-03-20",
    },
    {
      id: 3,
      subject: "Mathematics",
      chapter: "Trigonometry",
      topics: ["Ratios", "Identities", "Heights & Distances"],
      completion: 40,
      startDate: "2026-03-21",
      endDate: "2026-04-25",
    },
  ]);

  const [homework, setHomework] = useState<HomeworkItem[]>([
    {
      id: 1,
      date: "2026-02-28",
      subject: "Mathematics",
      topic: "Linear Equations",
      homework: "Ex 3.1 Q1-10, Ex 3.2 Q1-5",
      class: "10-A",
      submitted: 28,
      total: 35,
      dueDate: "2026-03-01",
    },
    {
      id: 2,
      date: "2026-02-27",
      subject: "Mathematics",
      topic: "Quadratic Equations",
      homework: "Ex 4.2 Q1-15",
      class: "10-A",
      submitted: 32,
      total: 35,
      dueDate: "2026-02-28",
    },
    {
      id: 3,
      date: "2026-02-26",
      subject: "Mathematics",
      topic: "Polynomials",
      homework: "Practice Set 5.1",
      class: "10-A",
      submitted: 35,
      total: 35,
      dueDate: "2026-02-27",
    },
  ]);

  const [studentRatings, setStudentRatings] = useState<StudentRating[]>([
    {
      id: 1,
      name: "Aarav Sharma",
      rollNo: "10A-001",
      class: "10-A",
      homework: 90,
      classwork: 85,
      behavior: 95,
      participation: 88,
      overall: 90,
      lastUpdated: "2026-02-28",
    },
    {
      id: 2,
      name: "Diya Patel",
      rollNo: "10A-002",
      class: "10-A",
      homework: 85,
      classwork: 90,
      behavior: 88,
      participation: 92,
      overall: 89,
      lastUpdated: "2026-02-28",
    },
    {
      id: 3,
      name: "Vihaan Kumar",
      rollNo: "10A-003",
      class: "10-A",
      homework: 95,
      classwork: 92,
      behavior: 90,
      participation: 95,
      overall: 93,
      lastUpdated: "2026-02-28",
    },
    {
      id: 4,
      name: "Ananya Singh",
      rollNo: "10A-004",
      class: "10-A",
      homework: 88,
      classwork: 87,
      behavior: 92,
      participation: 85,
      overall: 88,
      lastUpdated: "2026-02-28",
    },
  ]);

  const [reports, setReports] = useState<Report[]>([
    { id: 1, title: "Week 4 Report - Feb 2026", type: "weekly", date: "2026-02-28", period: "Feb 22-28" },
    { id: 2, title: "Week 3 Report - Feb 2026", type: "weekly", date: "2026-02-21", period: "Feb 15-21" },
    { id: 3, title: "Monthly Report - Jan 2026", type: "monthly", date: "2026-01-31", period: "January 2026" },
  ]);

  // Dialog States
  const [addSyllabusOpen, setAddSyllabusOpen] = useState(false);
  const [addTopicOpen, setAddTopicOpen] = useState(false);
  const [addHomeworkOpen, setAddHomeworkOpen] = useState(false);
  const [submitFeedbackOpen, setSubmitFeedbackOpen] = useState(false);
  const [viewReportOpen, setViewReportOpen] = useState(false);
  const [rateStudentOpen, setRateStudentOpen] = useState(false);
  const [editSyllabusOpen, setEditSyllabusOpen] = useState(false);
  const [viewSubmissionsOpen, setViewSubmissionsOpen] = useState(false);

  // Form States
  const [selectedSyllabus, setSelectedSyllabus] = useState<SyllabusItem | null>(null);
  const [selectedHomework, setSelectedHomework] = useState<HomeworkItem | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<StudentRating | null>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const [newSyllabus, setNewSyllabus] = useState({
    subject: "",
    chapter: "",
    topics: "",
    startDate: "",
    endDate: "",
  });

  const [newHomework, setNewHomework] = useState({
    subject: "",
    topic: "",
    homework: "",
    class: "10-A",
    dueDate: "",
  });

  const [newTopic, setNewTopic] = useState("");
  const [completionPercentage, setCompletionPercentage] = useState([50]);

  const [studentRatingForm, setStudentRatingForm] = useState({
    homework: 0,
    classwork: 0,
    behavior: 0,
    participation: 0,
    comments: "",
  });

  const [feedbackForm, setFeedbackForm] = useState({
    subject: "",
    category: "",
    details: "",
  });

  // Performance Chart Data
  const performanceChartData = [
    { week: "Week 1", avg: 75, hw: 78, cw: 72, behavior: 80 },
    { week: "Week 2", avg: 78, hw: 80, cw: 76, behavior: 82 },
    { week: "Week 3", avg: 82, hw: 85, cw: 79, behavior: 85 },
    { week: "Week 4", avg: 85, hw: 88, cw: 82, behavior: 87 },
  ];

  const classComparisonData = [
    { class: "10-A", avg: 85, hw: 88, cw: 82 },
    { class: "10-B", avg: 82, hw: 84, cw: 80 },
    { class: "9-A", avg: 78, hw: 80, cw: 76 },
  ];

  // Handlers - Syllabus
  const handleAddSyllabus = () => {
    if (!newSyllabus.subject || !newSyllabus.chapter || !newSyllabus.topics) {
      toast.error("Please fill all required fields!");
      return;
    }

    const topicsArray = newSyllabus.topics.split(",").map((t) => t.trim());
    const newItem: SyllabusItem = {
      id: syllabus.length + 1,
      subject: newSyllabus.subject,
      chapter: newSyllabus.chapter,
      topics: topicsArray,
      completion: 0,
      startDate: newSyllabus.startDate,
      endDate: newSyllabus.endDate,
    };

    setSyllabus([...syllabus, newItem]);
    toast.success("Syllabus added successfully!");
    setAddSyllabusOpen(false);
    setNewSyllabus({ subject: "", chapter: "", topics: "", startDate: "", endDate: "" });
  };

  const handleUpdateSyllabus = () => {
    if (!selectedSyllabus) return;

    setSyllabus(
      syllabus.map((item) =>
        item.id === selectedSyllabus.id ? { ...item, completion: completionPercentage[0] } : item
      )
    );
    toast.success("Syllabus updated successfully!");
    setEditSyllabusOpen(false);
  };

  const handleDeleteSyllabus = (id: number) => {
    setSyllabus(syllabus.filter((item) => item.id !== id));
    toast.success("Syllabus deleted successfully!");
  };

  const handleAddTopic = () => {
    if (!selectedSyllabus || !newTopic) {
      toast.error("Please enter topic name!");
      return;
    }

    setSyllabus(
      syllabus.map((item) =>
        item.id === selectedSyllabus.id ? { ...item, topics: [...item.topics, newTopic] } : item
      )
    );
    toast.success("Topic added successfully!");
    setAddTopicOpen(false);
    setNewTopic("");
  };

  // Handlers - Homework
  const handleAddHomework = () => {
    if (!newHomework.subject || !newHomework.topic || !newHomework.homework || !newHomework.dueDate) {
      toast.error("Please fill all required fields!");
      return;
    }

    const newItem: HomeworkItem = {
      id: homework.length + 1,
      date: new Date().toISOString().split("T")[0],
      subject: newHomework.subject,
      topic: newHomework.topic,
      homework: newHomework.homework,
      class: newHomework.class,
      submitted: 0,
      total: 35,
      dueDate: newHomework.dueDate,
    };

    setHomework([newItem, ...homework]);
    toast.success("Homework uploaded successfully!");
    setAddHomeworkOpen(false);
    setNewHomework({ subject: "", topic: "", homework: "", class: "10-A", dueDate: "" });
  };

  const handleDeleteHomework = (id: number) => {
    setHomework(homework.filter((item) => item.id !== id));
    toast.success("Homework deleted successfully!");
  };

  // Handlers - Ratings
  const handleUpdateRating = () => {
    if (!selectedStudent) return;

    const overall =
      (studentRatingForm.homework +
        studentRatingForm.classwork +
        studentRatingForm.behavior +
        studentRatingForm.participation) /
      4;

    setStudentRatings(
      studentRatings.map((student) =>
        student.id === selectedStudent.id
          ? {
              ...student,
              homework: studentRatingForm.homework,
              classwork: studentRatingForm.classwork,
              behavior: studentRatingForm.behavior,
              participation: studentRatingForm.participation,
              overall: Math.round(overall),
              lastUpdated: new Date().toISOString().split("T")[0],
            }
          : student
      )
    );

    toast.success("Student rating updated successfully!");
    setRateStudentOpen(false);
    setStudentRatingForm({ homework: 0, classwork: 0, behavior: 0, participation: 0, comments: "" });
  };

  const handleSubmitFeedback = () => {
    if (!feedbackForm.subject || !feedbackForm.category || !feedbackForm.details) {
      toast.error("Please fill all fields!");
      return;
    }

    toast.success("Feedback submitted to admin successfully!");
    setSubmitFeedbackOpen(false);
    setFeedbackForm({ subject: "", category: "", details: "" });
  };

  // Calculate Stats
  const totalTopics = syllabus.reduce((sum, item) => sum + item.topics.length, 0);
  const avgCompletion =
    syllabus.reduce((sum, item) => sum + item.completion, 0) / syllabus.length || 0;
  const totalHomeworkSubmitted = homework.reduce((sum, item) => sum + item.submitted, 0);
  const totalHomeworkAssigned = homework.reduce((sum, item) => sum + item.total, 0);
  const hwCompletionRate =
    totalHomeworkAssigned > 0 ? (totalHomeworkSubmitted / totalHomeworkAssigned) * 100 : 0;
  const avgRating =
    studentRatings.reduce((sum, student) => sum + student.overall, 0) / studentRatings.length || 0;

  return (
    <AdminLayout>
      <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Child Track - Teacher Portal</h1>
              <p className="text-muted-foreground">
                Manage syllabus, homework, ratings & student performance
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setAddSyllabusOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Syllabus
              </Button>
              <Button onClick={() => setAddHomeworkOpen(true)} variant="secondary">
                <Upload className="h-4 w-4 mr-2" />
                Upload Homework
              </Button>
              <Link to="/teacher">
                <Button variant="outline">Back to Dashboard</Button>
              </Link>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      Total Topics
                    </p>
                    <h3 className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                      {totalTopics}
                    </h3>
                    <p className="text-xs text-blue-600 mt-1">{Math.round(avgCompletion)}% Complete</p>
                  </div>
                  <BookOpen className="h-12 w-12 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">
                      HW Completion
                    </p>
                    <h3 className="text-3xl font-bold text-green-900 dark:text-green-100">
                      {hwCompletionRate.toFixed(1)}%
                    </h3>
                    <p className="text-xs text-green-600 mt-1">
                      {totalHomeworkSubmitted}/{totalHomeworkAssigned}
                    </p>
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
                      Avg Rating
                    </p>
                    <h3 className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                      {avgRating.toFixed(1)}/100
                    </h3>
                    <p className="text-xs text-orange-600 mt-1">
                      <TrendingUp className="inline h-3 w-3" /> +2.5 from last week
                    </p>
                  </div>
                  <Star className="h-12 w-12 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                      Students
                    </p>
                    <h3 className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                      {studentRatings.length}
                    </h3>
                    <p className="text-xs text-purple-600 mt-1">Class 10-A</p>
                  </div>
                  <Users className="h-12 w-12 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="syllabus" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
              <TabsTrigger value="homework">Homework</TabsTrigger>
              <TabsTrigger value="ratings">Ratings</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            {/* Syllabus Tab */}
            <TabsContent value="syllabus" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Syllabus Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {syllabus.length === 0 ? (
                      <div className="text-center py-12">
                        <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No syllabus added yet</p>
                        <Button onClick={() => setAddSyllabusOpen(true)} className="mt-4">
                          Add First Syllabus
                        </Button>
                      </div>
                    ) : (
                      syllabus.map((item) => (
                        <Card key={item.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className="font-semibold text-lg">{item.chapter}</h4>
                                <p className="text-sm text-muted-foreground">{item.subject}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary">{item.completion}% Complete</Badge>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedSyllabus(item);
                                    setCompletionPercentage([item.completion]);
                                    setEditSyllabusOpen(true);
                                  }}
                                >
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteSyllabus(item.id)}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="mt-3">
                              <p className="text-sm font-medium mb-2">Topics ({item.topics.length}):</p>
                              <div className="flex flex-wrap gap-2">
                                {item.topics.map((topic, idx) => (
                                  <Badge key={idx} variant="outline">
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
                              <span>Start: {item.startDate}</span>
                              <span>End: {item.endDate}</span>
                            </div>
                            <div className="mt-3">
                              <div className="w-full bg-secondary rounded-full h-2">
                                <div
                                  className="bg-primary h-2 rounded-full transition-all"
                                  style={{ width: `${item.completion}%` }}
                                />
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedSyllabus(item);
                                  setAddTopicOpen(true);
                                }}
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                Add Topic
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Homework Tab */}
            <TabsContent value="homework" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Homework Management</CardTitle>
                </CardHeader>
                <CardContent>
                  {homework.length === 0 ? (
                    <div className="text-center py-12">
                      <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">No homework assigned yet</p>
                      <Button onClick={() => setAddHomeworkOpen(true)} className="mt-4">
                        Upload First Homework
                      </Button>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Subject</TableHead>
                          <TableHead>Topic</TableHead>
                          <TableHead>Homework</TableHead>
                          <TableHead>Due Date</TableHead>
                          <TableHead>Submission</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {homework.map((hw) => (
                          <TableRow key={hw.id}>
                            <TableCell>{hw.date}</TableCell>
                            <TableCell>{hw.subject}</TableCell>
                            <TableCell>{hw.topic}</TableCell>
                            <TableCell className="font-medium">{hw.homework}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{hw.dueDate}</Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span className="text-sm">
                                  {hw.submitted}/{hw.total}
                                </span>
                                <Badge variant="secondary">
                                  {Math.round((hw.submitted / hw.total) * 100)}%
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedHomework(hw);
                                    setViewSubmissionsOpen(true);
                                  }}
                                >
                                  <Eye className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteHomework(hw.id)}
                                >
                                  <Trash2 className="h-3 w-3" />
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

            {/* Ratings Tab */}
            <TabsContent value="ratings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Rating System</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Roll No</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Homework</TableHead>
                        <TableHead>Classwork</TableHead>
                        <TableHead>Behavior</TableHead>
                        <TableHead>Participation</TableHead>
                        <TableHead>Overall</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {studentRatings.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.rollNo}</TableCell>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{student.homework}%</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{student.classwork}%</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{student.behavior}%</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{student.participation}%</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 mr-1 fill-yellow-500" />
                              <span className="font-semibold">{student.overall}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {student.lastUpdated}
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedStudent(student);
                                setStudentRatingForm({
                                  homework: student.homework,
                                  classwork: student.classwork,
                                  behavior: student.behavior,
                                  participation: student.participation,
                                  comments: "",
                                });
                                setRateStudentOpen(true);
                              }}
                            >
                              Update Rating
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Performance Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={performanceChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="avg" stroke="#06B6D4" name="Average" strokeWidth={2} />
                        <Line type="monotone" dataKey="hw" stroke="#10B981" name="Homework" strokeWidth={2} />
                        <Line type="monotone" dataKey="cw" stroke="#F59E0B" name="Classwork" strokeWidth={2} />
                        <Line
                          type="monotone"
                          dataKey="behavior"
                          stroke="#8B5CF6"
                          name="Behavior"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Class Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={classComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="class" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="avg" fill="#06B6D4" name="Average" />
                        <Bar dataKey="hw" fill="#10B981" name="Homework" />
                        <Bar dataKey="cw" fill="#F59E0B" name="Classwork" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {studentRatings
                      .sort((a, b) => b.overall - a.overall)
                      .slice(0, 5)
                      .map((student, index) => (
                        <div key={student.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-semibold">{student.name}</p>
                              <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                            <span className="text-xl font-bold">{student.overall}%</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly & Monthly Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <Button
                        onClick={() => {
                          setSelectedReport(reports[0]);
                          setViewReportOpen(true);
                        }}
                        className="flex-1"
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Weekly Report
                      </Button>
                      <Button variant="secondary" className="flex-1">
                        <Calendar className="h-4 w-4 mr-2" />
                        Generate Monthly Report
                      </Button>
                      <Button variant="outline" onClick={() => setSubmitFeedbackOpen(true)}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Submit Feedback
                      </Button>
                    </div>
                    <div className="mt-6">
                      <h4 className="font-semibold mb-3">Recent Reports</h4>
                      <div className="space-y-2">
                        {reports.map((report) => (
                          <Card key={report.id}>
                            <CardContent className="p-4 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-muted-foreground" />
                                <div>
                                  <p className="font-medium">{report.title}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {report.period} • {report.date}
                                  </p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedReport(report);
                                    setViewReportOpen(true);
                                  }}
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  View
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Download className="h-3 w-3 mr-1" />
                                  Download
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Add Syllabus Dialog */}
          <Dialog open={addSyllabusOpen} onOpenChange={setAddSyllabusOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Syllabus</DialogTitle>
                <DialogDescription>Add a new chapter to your syllabus</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Subject *</Label>
                  <Select value={newSyllabus.subject} onValueChange={(value) => setNewSyllabus({ ...newSyllabus, subject: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Social Science">Social Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Chapter Name *</Label>
                  <Input
                    placeholder="Enter chapter name"
                    value={newSyllabus.chapter}
                    onChange={(e) => setNewSyllabus({ ...newSyllabus, chapter: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Topics (comma-separated) *</Label>
                  <Textarea
                    placeholder="Topic 1, Topic 2, Topic 3"
                    value={newSyllabus.topics}
                    onChange={(e) => setNewSyllabus({ ...newSyllabus, topics: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      type="date"
                      value={newSyllabus.startDate}
                      onChange={(e) => setNewSyllabus({ ...newSyllabus, startDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      type="date"
                      value={newSyllabus.endDate}
                      onChange={(e) => setNewSyllabus({ ...newSyllabus, endDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddSyllabusOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddSyllabus}>Add Syllabus</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Edit Syllabus Dialog */}
          <Dialog open={editSyllabusOpen} onOpenChange={setEditSyllabusOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Update Syllabus Completion</DialogTitle>
                <DialogDescription>
                  {selectedSyllabus && `${selectedSyllabus.chapter} - ${selectedSyllabus.subject}`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Completion Percentage</Label>
                  <Slider
                    value={completionPercentage}
                    onValueChange={setCompletionPercentage}
                    max={100}
                    step={5}
                    className="mt-2"
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    {completionPercentage[0]}% complete
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditSyllabusOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdateSyllabus}>Update</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Add Topic Dialog */}
          <Dialog open={addTopicOpen} onOpenChange={setAddTopicOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Topic</DialogTitle>
                <DialogDescription>
                  {selectedSyllabus && `Adding to ${selectedSyllabus.chapter}`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Topic Name</Label>
                  <Input
                    placeholder="Enter topic name"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddTopicOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddTopic}>Add Topic</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Add Homework Dialog */}
          <Dialog open={addHomeworkOpen} onOpenChange={setAddHomeworkOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Daily Homework</DialogTitle>
                <DialogDescription>Assign homework to students</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Subject *</Label>
                  <Select value={newHomework.subject} onValueChange={(value) => setNewHomework({ ...newHomework, subject: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Social Science">Social Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Class *</Label>
                  <Select value={newHomework.class} onValueChange={(value) => setNewHomework({ ...newHomework, class: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10-A">10-A</SelectItem>
                      <SelectItem value="10-B">10-B</SelectItem>
                      <SelectItem value="9-A">9-A</SelectItem>
                      <SelectItem value="9-B">9-B</SelectItem>
                      <SelectItem value="8-A">8-A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Topic *</Label>
                  <Input
                    placeholder="Enter topic"
                    value={newHomework.topic}
                    onChange={(e) => setNewHomework({ ...newHomework, topic: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Homework Details *</Label>
                  <Textarea
                    placeholder="Enter homework details (e.g., Ex 3.1 Q1-10)"
                    value={newHomework.homework}
                    onChange={(e) => setNewHomework({ ...newHomework, homework: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Due Date *</Label>
                  <Input
                    type="date"
                    value={newHomework.dueDate}
                    onChange={(e) => setNewHomework({ ...newHomework, dueDate: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddHomeworkOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddHomework}>Upload Homework</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Rate Student Dialog */}
          <Dialog open={rateStudentOpen} onOpenChange={setRateStudentOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Update Student Rating</DialogTitle>
                <DialogDescription>
                  {selectedStudent && `Rating for ${selectedStudent.name} (${selectedStudent.rollNo})`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Homework Completion (%)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={studentRatingForm.homework}
                    onChange={(e) =>
                      setStudentRatingForm({ ...studentRatingForm, homework: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div>
                  <Label>Classwork Performance (%)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={studentRatingForm.classwork}
                    onChange={(e) =>
                      setStudentRatingForm({ ...studentRatingForm, classwork: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div>
                  <Label>Behavior Rating (%)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={studentRatingForm.behavior}
                    onChange={(e) =>
                      setStudentRatingForm({ ...studentRatingForm, behavior: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div>
                  <Label>Participation (%)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={studentRatingForm.participation}
                    onChange={(e) =>
                      setStudentRatingForm({
                        ...studentRatingForm,
                        participation: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div>
                  <Label>Comments (Optional)</Label>
                  <Textarea
                    placeholder="Add any additional comments..."
                    value={studentRatingForm.comments}
                    onChange={(e) => setStudentRatingForm({ ...studentRatingForm, comments: e.target.value })}
                  />
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="text-sm font-medium mb-2">Overall Rating Preview:</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    <span className="text-2xl font-bold">
                      {Math.round(
                        (studentRatingForm.homework +
                          studentRatingForm.classwork +
                          studentRatingForm.behavior +
                          studentRatingForm.participation) /
                          4
                      )}
                      %
                    </span>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setRateStudentOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdateRating}>Update Rating</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Submissions Dialog */}
          <Dialog open={viewSubmissionsOpen} onOpenChange={setViewSubmissionsOpen}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Homework Submissions</DialogTitle>
                <DialogDescription>
                  {selectedHomework &&
                    `${selectedHomework.subject} - ${selectedHomework.topic} (${selectedHomework.date})`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Submitted</p>
                      <p className="text-2xl font-bold text-green-600">
                        {selectedHomework?.submitted || 0}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Pending</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {selectedHomework ? selectedHomework.total - selectedHomework.submitted : 0}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Rate</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {selectedHomework
                          ? Math.round((selectedHomework.submitted / selectedHomework.total) * 100)
                          : 0}
                        %
                      </p>
                    </CardContent>
                  </Card>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Student Status</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Roll No</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Submitted At</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {studentRatings.slice(0, 5).map((student, index) => (
                        <TableRow key={student.id}>
                          <TableCell>{student.rollNo}</TableCell>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>
                            <Badge variant={index % 3 === 0 ? "secondary" : "default"}>
                              {index % 3 === 0 ? "Pending" : "Submitted"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {index % 3 === 0 ? "-" : "2026-02-28 10:30 AM"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewSubmissionsOpen(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Submit Feedback Dialog */}
          <Dialog open={submitFeedbackOpen} onOpenChange={setSubmitFeedbackOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Submit Feedback to Admin</DialogTitle>
                <DialogDescription>Share your observations and suggestions</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Subject *</Label>
                  <Input
                    placeholder="Enter feedback subject"
                    value={feedbackForm.subject}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, subject: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Category *</Label>
                  <Select value={feedbackForm.category} onValueChange={(value) => setFeedbackForm({ ...feedbackForm, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student Concern</SelectItem>
                      <SelectItem value="facility">Facility Issue</SelectItem>
                      <SelectItem value="suggestion">Suggestion</SelectItem>
                      <SelectItem value="curriculum">Curriculum</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Feedback Details *</Label>
                  <Textarea
                    placeholder="Describe your feedback in detail..."
                    rows={5}
                    value={feedbackForm.details}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, details: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSubmitFeedbackOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitFeedback}>Submit Feedback</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Report Dialog */}
          <Dialog open={viewReportOpen} onOpenChange={setViewReportOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {selectedReport?.title || "Weekly Performance Report"}
                </DialogTitle>
                <DialogDescription>
                  {selectedReport?.period || "Week 4 - February 2026"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Avg Attendance</p>
                      <p className="text-2xl font-bold">94%</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">HW Completion</p>
                      <p className="text-2xl font-bold">{hwCompletionRate.toFixed(0)}%</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Avg Rating</p>
                      <p className="text-2xl font-bold">{avgRating.toFixed(0)}%</p>
                    </CardContent>
                  </Card>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Summary</h4>
                  <p className="text-sm text-muted-foreground">
                    Overall class performance showed improvement this week. Homework completion rate
                    is at {hwCompletionRate.toFixed(1)}% with {totalHomeworkSubmitted} out of{" "}
                    {totalHomeworkAssigned} submissions. Students are engaging well with new topics.
                    Average student rating stands at {avgRating.toFixed(1)}%, showing positive
                    progress across all parameters.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Highlights</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Syllabus completion: {avgCompletion.toFixed(1)}%</li>
                    <li>Total topics covered: {totalTopics}</li>
                    <li>Active students: {studentRatings.length}</li>
                    <li>Homework assigned: {homework.length} assignments</li>
                  </ul>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewReportOpen(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
    </AdminLayout>
  );
}
