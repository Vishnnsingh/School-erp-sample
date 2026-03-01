import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";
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
  Award,
  TrendingUp,
  Calendar,
  Clock,
  FileText,
  Target,
  Trophy,
  Eye,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router";

// Types
interface SyllabusProgress {
  id: number;
  subject: string;
  chapter: string;
  topics: { name: string; completed: boolean }[];
  completion: number;
  dueDate: string;
}

interface Homework {
  id: number;
  subject: string;
  topic: string;
  description: string;
  assignedDate: string;
  dueDate: string;
  status: "pending" | "submitted" | "late";
  grade?: string;
  feedback?: string;
}

interface Performance {
  subject: string;
  homework: number;
  classwork: number;
  behavior: number;
  participation: number;
  overall: number;
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  date: string;
  category: string;
}

export default function StudentChildTrack() {
  // State Management
  const [syllabusProgress, setSyllabusProgress] = useState<SyllabusProgress[]>([
    {
      id: 1,
      subject: "Mathematics",
      chapter: "Algebra",
      topics: [
        { name: "Linear Equations", completed: true },
        { name: "Quadratic Equations", completed: true },
        { name: "Polynomials", completed: false },
      ],
      completion: 67,
      dueDate: "2026-03-15",
    },
    {
      id: 2,
      subject: "Science",
      chapter: "Chemical Reactions",
      topics: [
        { name: "Types of Reactions", completed: true },
        { name: "Rate of Reaction", completed: false },
        { name: "Chemical Equations", completed: false },
      ],
      completion: 33,
      dueDate: "2026-03-20",
    },
    {
      id: 3,
      subject: "English",
      chapter: "Literature",
      topics: [
        { name: "Poetry Analysis", completed: true },
        { name: "Drama", completed: true },
        { name: "Novel Study", completed: true },
      ],
      completion: 100,
      dueDate: "2026-03-10",
    },
  ]);

  const [homework, setHomework] = useState<Homework[]>([
    {
      id: 1,
      subject: "Mathematics",
      topic: "Linear Equations",
      description: "Solve Ex 3.1 Q1-10, Ex 3.2 Q1-5",
      assignedDate: "2026-02-28",
      dueDate: "2026-03-01",
      status: "submitted",
      grade: "A",
      feedback: "Excellent work! All solutions are correct.",
    },
    {
      id: 2,
      subject: "Science",
      topic: "Chemical Reactions",
      description: "Complete worksheet on Types of Reactions",
      assignedDate: "2026-02-28",
      dueDate: "2026-03-02",
      status: "pending",
    },
    {
      id: 3,
      subject: "English",
      topic: "Poetry Analysis",
      description: "Write analysis of 'The Road Not Taken'",
      assignedDate: "2026-02-27",
      dueDate: "2026-02-28",
      status: "late",
      grade: "B+",
      feedback: "Good analysis but submitted late.",
    },
    {
      id: 4,
      subject: "Mathematics",
      topic: "Quadratic Equations",
      description: "Practice problems from textbook",
      assignedDate: "2026-02-26",
      dueDate: "2026-02-29",
      status: "pending",
    },
  ]);

  const [performance] = useState<Performance[]>([
    {
      subject: "Mathematics",
      homework: 90,
      classwork: 85,
      behavior: 95,
      participation: 88,
      overall: 90,
    },
    {
      subject: "Science",
      homework: 85,
      classwork: 88,
      behavior: 90,
      participation: 85,
      overall: 87,
    },
    {
      subject: "English",
      homework: 92,
      classwork: 90,
      behavior: 95,
      participation: 90,
      overall: 92,
    },
    {
      subject: "Hindi",
      homework: 88,
      classwork: 85,
      behavior: 90,
      participation: 87,
      overall: 88,
    },
    {
      subject: "Social Science",
      homework: 85,
      classwork: 87,
      behavior: 92,
      participation: 88,
      overall: 88,
    },
  ]);

  const [achievements] = useState<Achievement[]>([
    {
      id: 1,
      title: "Perfect Attendance",
      description: "100% attendance for the month",
      icon: "trophy",
      date: "2026-02-28",
      category: "Attendance",
    },
    {
      id: 2,
      title: "Homework Champion",
      description: "Submitted all homework on time",
      icon: "star",
      date: "2026-02-25",
      category: "Academic",
    },
    {
      id: 3,
      title: "Top Performer",
      description: "Highest score in Mathematics test",
      icon: "award",
      date: "2026-02-20",
      category: "Academic",
    },
    {
      id: 4,
      title: "Class Leader",
      description: "Outstanding behavior and participation",
      icon: "medal",
      date: "2026-02-15",
      category: "Behavior",
    },
  ]);

  // Dialog States
  const [viewHomeworkOpen, setViewHomeworkOpen] = useState(false);
  const [viewReportOpen, setViewReportOpen] = useState(false);
  const [viewSyllabusOpen, setViewSyllabusOpen] = useState(false);
  const [selectedHomework, setSelectedHomework] = useState<Homework | null>(null);
  const [selectedSyllabus, setSelectedSyllabus] = useState<SyllabusProgress | null>(null);

  // Performance Chart Data
  const weeklyProgress = [
    { week: "Week 1", score: 75, homework: 78, behavior: 80 },
    { week: "Week 2", score: 78, homework: 80, behavior: 82 },
    { week: "Week 3", score: 82, homework: 85, behavior: 85 },
    { week: "Week 4", score: 85, homework: 88, behavior: 87 },
  ];

  const subjectComparison = performance.map((p) => ({
    subject: p.subject.substring(0, 10),
    score: p.overall,
  }));

  const radarData = performance.slice(0, 5).map((p) => ({
    subject: p.subject.substring(0, 8),
    A: p.overall,
  }));

  // Handlers
  const handleMarkHomework = (id: number, status: "submitted" | "pending") => {
    setHomework(
      homework.map((hw) =>
        hw.id === id
          ? { ...hw, status }
          : hw
      )
    );
    if (status === "submitted") {
      toast.success("Homework marked as submitted!");
    }
  };

  // Calculate Stats
  const totalHomework = homework.length;
  const submittedHomework = homework.filter((hw) => hw.status === "submitted").length;
  const pendingHomework = homework.filter((hw) => hw.status === "pending").length;
  const lateHomework = homework.filter((hw) => hw.status === "late").length;
  const hwCompletionRate = totalHomework > 0 ? (submittedHomework / totalHomework) * 100 : 0;

  const avgPerformance = performance.reduce((sum, p) => sum + p.overall, 0) / performance.length || 0;
  const totalTopics = syllabusProgress.reduce((sum, s) => sum + s.topics.length, 0);
  const completedTopics = syllabusProgress.reduce(
    (sum, s) => sum + s.topics.filter((t) => t.completed).length,
    0
  );
  const avgSyllabusCompletion =
    syllabusProgress.reduce((sum, s) => sum + s.completion, 0) / syllabusProgress.length || 0;

  return (
    <AdminLayout>
      <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Child Track - Student Portal</h1>
              <p className="text-muted-foreground">
                Track your progress, homework, and achievements
              </p>
            </div>
            <Link to="/student">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      Overall Performance
                    </p>
                    <h3 className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                      {avgPerformance.toFixed(1)}%
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3 text-blue-600" />
                      <span className="text-xs text-blue-600">+3.2% this week</span>
                    </div>
                  </div>
                  <Star className="h-12 w-12 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">
                      Homework Status
                    </p>
                    <h3 className="text-3xl font-bold text-green-900 dark:text-green-100">
                      {submittedHomework}/{totalHomework}
                    </h3>
                    <p className="text-xs text-green-600 mt-1">
                      {hwCompletionRate.toFixed(0)}% completed
                    </p>
                  </div>
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                      Syllabus Progress
                    </p>
                    <h3 className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                      {completedTopics}/{totalTopics}
                    </h3>
                    <p className="text-xs text-purple-600 mt-1">
                      {avgSyllabusCompletion.toFixed(0)}% complete
                    </p>
                  </div>
                  <BookOpen className="h-12 w-12 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-700 dark:text-orange-300">
                      Achievements
                    </p>
                    <h3 className="text-3xl font-bold text-orange-900 dark:text-orange-100">
                      {achievements.length}
                    </h3>
                    <p className="text-xs text-orange-600 mt-1">This month</p>
                  </div>
                  <Trophy className="h-12 w-12 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="homework" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="homework">Homework</TabsTrigger>
              <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            {/* Homework Tab */}
            <TabsContent value="homework" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Pending</p>
                        <p className="text-2xl font-bold">{pendingHomework}</p>
                      </div>
                      <Clock className="h-8 w-8 text-orange-500" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Submitted</p>
                        <p className="text-2xl font-bold">{submittedHomework}</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Late</p>
                        <p className="text-2xl font-bold">{lateHomework}</p>
                      </div>
                      <Clock className="h-8 w-8 text-red-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>My Homework</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead>Topic</TableHead>
                        <TableHead>Assigned</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {homework.map((hw) => (
                        <TableRow key={hw.id}>
                          <TableCell className="font-medium">{hw.subject}</TableCell>
                          <TableCell>{hw.topic}</TableCell>
                          <TableCell>{hw.assignedDate}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{hw.dueDate}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                hw.status === "submitted"
                                  ? "default"
                                  : hw.status === "late"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {hw.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {hw.grade ? (
                              <Badge variant="default">{hw.grade}</Badge>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedHomework(hw);
                                  setViewHomeworkOpen(true);
                                }}
                              >
                                <Eye className="h-3 w-3" />
                              </Button>
                              {hw.status === "pending" && (
                                <Button
                                  size="sm"
                                  onClick={() => handleMarkHomework(hw.id, "submitted")}
                                >
                                  Submit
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

            {/* Syllabus Tab */}
            <TabsContent value="syllabus" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Syllabus Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {syllabusProgress.map((syllabus) => (
                      <Card key={syllabus.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-lg">{syllabus.chapter}</h4>
                              <p className="text-sm text-muted-foreground">{syllabus.subject}</p>
                            </div>
                            <div className="text-right">
                              <Badge variant="secondary">{syllabus.completion}% Complete</Badge>
                              <p className="text-xs text-muted-foreground mt-1">
                                Due: {syllabus.dueDate}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2 mb-3">
                            {syllabus.topics.map((topic, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                {topic.completed ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : (
                                  <div className="h-4 w-4 rounded-full border-2 border-muted" />
                                )}
                                <span
                                  className={
                                    topic.completed
                                      ? "text-sm"
                                      : "text-sm text-muted-foreground"
                                  }
                                >
                                  {topic.name}
                                </span>
                              </div>
                            ))}
                          </div>

                          <Progress value={syllabus.completion} className="h-2" />

                          <Button
                            size="sm"
                            variant="outline"
                            className="mt-3"
                            onClick={() => {
                              setSelectedSyllabus(syllabus);
                              setViewSyllabusOpen(true);
                            }}
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View Details
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Progress Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weeklyProgress}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="score"
                          stroke="#06B6D4"
                          name="Overall"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="homework"
                          stroke="#10B981"
                          name="Homework"
                          strokeWidth={2}
                        />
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
                    <CardTitle>Subject-wise Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={subjectComparison}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="score" fill="#06B6D4" name="Score %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Subject Performance Radar</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <ResponsiveContainer width="100%" height={400}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar
                        name="Performance"
                        dataKey="A"
                        stroke="#06B6D4"
                        fill="#06B6D4"
                        fillOpacity={0.6}
                      />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detailed Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead>Homework</TableHead>
                        <TableHead>Classwork</TableHead>
                        <TableHead>Behavior</TableHead>
                        <TableHead>Participation</TableHead>
                        <TableHead>Overall</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {performance.map((perf, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium">{perf.subject}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{perf.homework}%</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{perf.classwork}%</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{perf.behavior}%</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{perf.participation}%</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                              <span className="font-semibold">{perf.overall}%</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Achievements Tab */}
            <TabsContent value="achievements" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>My Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <Card key={achievement.id} className="border-2">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                              {achievement.icon === "trophy" && (
                                <Trophy className="h-8 w-8 text-white" />
                              )}
                              {achievement.icon === "star" && (
                                <Star className="h-8 w-8 text-white fill-white" />
                              )}
                              {achievement.icon === "award" && (
                                <Award className="h-8 w-8 text-white" />
                              )}
                              {achievement.icon === "medal" && (
                                <Target className="h-8 w-8 text-white" />
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-lg mb-1">{achievement.title}</h4>
                              <p className="text-sm text-muted-foreground mb-2">
                                {achievement.description}
                              </p>
                              <div className="flex items-center gap-2 text-xs">
                                <Badge variant="outline">{achievement.category}</Badge>
                                <span className="text-muted-foreground">•</span>
                                <span className="text-muted-foreground">{achievement.date}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Achievement Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Academic Excellence</span>
                        <span className="text-sm text-muted-foreground">8/10</span>
                      </div>
                      <Progress value={80} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Perfect Attendance</span>
                        <span className="text-sm text-muted-foreground">28/30 days</span>
                      </div>
                      <Progress value={93} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Homework Champion</span>
                        <span className="text-sm text-muted-foreground">
                          {submittedHomework}/{totalHomework}
                        </span>
                      </div>
                      <Progress value={hwCompletionRate} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Progress Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button onClick={() => setViewReportOpen(true)} className="w-full" size="lg">
                      <FileText className="h-5 w-5 mr-2" />
                      View Current Month Report
                    </Button>

                    <div className="space-y-2">
                      <h4 className="font-semibold">Available Reports</h4>
                      {[
                        { title: "February 2026 Report", date: "2026-02-28", type: "Monthly" },
                        { title: "Week 4 Report", date: "2026-02-28", type: "Weekly" },
                        { title: "January 2026 Report", date: "2026-01-31", type: "Monthly" },
                      ].map((report, idx) => (
                        <Card key={idx}>
                          <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{report.title}</p>
                                <p className="text-sm text-muted-foreground">
                                  {report.type} • {report.date}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" onClick={() => setViewReportOpen(true)}>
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
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* View Homework Dialog */}
          <Dialog open={viewHomeworkOpen} onOpenChange={setViewHomeworkOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Homework Details</DialogTitle>
                <DialogDescription>
                  {selectedHomework && `${selectedHomework.subject} - ${selectedHomework.topic}`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm">{selectedHomework?.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Assigned Date</p>
                    <p className="font-medium">{selectedHomework?.assignedDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p className="font-medium">{selectedHomework?.dueDate}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge
                    variant={
                      selectedHomework?.status === "submitted"
                        ? "default"
                        : selectedHomework?.status === "late"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {selectedHomework?.status}
                  </Badge>
                </div>
                {selectedHomework?.grade && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Grade</p>
                    <Badge variant="default" className="text-lg">
                      {selectedHomework.grade}
                    </Badge>
                  </div>
                )}
                {selectedHomework?.feedback && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Teacher Feedback</p>
                    <p className="text-sm bg-secondary/30 p-3 rounded">{selectedHomework.feedback}</p>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewHomeworkOpen(false)}>
                  Close
                </Button>
                {selectedHomework?.status === "pending" && (
                  <Button
                    onClick={() => {
                      if (selectedHomework) {
                        handleMarkHomework(selectedHomework.id, "submitted");
                        setViewHomeworkOpen(false);
                      }
                    }}
                  >
                    Mark as Submitted
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Syllabus Dialog */}
          <Dialog open={viewSyllabusOpen} onOpenChange={setViewSyllabusOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Syllabus Details</DialogTitle>
                <DialogDescription>
                  {selectedSyllabus && `${selectedSyllabus.chapter} - ${selectedSyllabus.subject}`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Topics ({selectedSyllabus?.topics.length})</h4>
                  <div className="space-y-2">
                    {selectedSyllabus?.topics.map((topic, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-2 bg-secondary/30 rounded"
                      >
                        {topic.completed ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <div className="h-5 w-5 rounded-full border-2 border-muted" />
                        )}
                        <span className={topic.completed ? "" : "text-muted-foreground"}>
                          {topic.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Progress</h4>
                  <div className="space-y-2">
                    <Progress value={selectedSyllabus?.completion || 0} className="h-3" />
                    <p className="text-sm text-muted-foreground">
                      {selectedSyllabus?.completion}% complete
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Target Completion Date</p>
                  <p className="font-medium">{selectedSyllabus?.dueDate}</p>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => setViewSyllabusOpen(false)}>Close</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Report Dialog */}
          <Dialog open={viewReportOpen} onOpenChange={setViewReportOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Monthly Performance Report</DialogTitle>
                <DialogDescription>February 2026</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Overall Score</p>
                      <p className="text-2xl font-bold">{avgPerformance.toFixed(0)}%</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">Attendance</p>
                      <p className="text-2xl font-bold">94%</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <p className="text-sm text-muted-foreground">HW Completion</p>
                      <p className="text-2xl font-bold">{hwCompletionRate.toFixed(0)}%</p>
                    </CardContent>
                  </Card>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Summary</h4>
                  <p className="text-sm text-muted-foreground">
                    Excellent progress this month! Overall performance stands at{" "}
                    {avgPerformance.toFixed(1)}% with {submittedHomework} out of {totalHomework}{" "}
                    homework submitted. Syllabus completion is at {avgSyllabusCompletion.toFixed(0)}%
                    . Keep up the great work!
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Achievements</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    {achievements.slice(0, 3).map((a) => (
                      <li key={a.id}>{a.title}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Teacher Comments</h4>
                  <p className="text-sm text-muted-foreground bg-secondary/30 p-3 rounded">
                    Excellent student with consistent performance across all subjects. Shows great
                    dedication and participates actively in class. Keep maintaining this momentum!
                  </p>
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
