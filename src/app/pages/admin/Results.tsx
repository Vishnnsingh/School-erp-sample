import { useState } from "react";
import {
  Award,
  Plus,
  Upload,
  Download,
  Edit,
  Lock,
  Unlock,
  FileText,
  TrendingUp,
  Users,
  BookOpen,
  Eye,
  Trash2,
  Check,
  X,
  AlertCircle,
  Trophy,
  BarChart3
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

export default function Results() {
  const [activeTab, setActiveTab] = useState("overview");
  const [markEntryOpen, setMarkEntryOpen] = useState(false);
  const { isLoading, error, hasPermission } = useModuleStates();
  const [excelUploadOpen, setExcelUploadOpen] = useState(false);
  const [publishConfirmOpen, setPublishConfirmOpen] = useState(false);
  const [lockConfirmOpen, setLockConfirmOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [markData, setMarkData] = useState({
    class: "",
    section: "",
    subject: "",
    examType: "",
    maxMarks: ""
  });

  const stats = [
    {
      title: "Total Results",
      value: "45",
      change: "+8",
      icon: FileText,
      color: "bg-chart-1"
    },
    {
      title: "Published",
      value: "38",
      change: "+5",
      icon: Check,
      color: "bg-success"
    },
    {
      title: "Pending",
      value: "7",
      change: "-2",
      icon: AlertCircle,
      color: "bg-warning"
    },
    {
      title: "Avg Performance",
      value: "82.5%",
      change: "+3.2%",
      icon: TrendingUp,
      color: "bg-accent"
    }
  ];

  const exams = [
    {
      id: 1,
      name: "First Terminal Exam",
      class: "10th",
      section: "A",
      date: "2026-03-15",
      totalStudents: 45,
      marksEntered: 45,
      status: "Published",
      locked: true,
      avgScore: 78.5
    },
    {
      id: 2,
      name: "Mid Term Exam",
      class: "10th",
      section: "B",
      date: "2026-03-10",
      totalStudents: 42,
      marksEntered: 42,
      status: "Published",
      locked: false,
      avgScore: 82.3
    },
    {
      id: 3,
      name: "Unit Test 1",
      class: "9th",
      section: "A",
      date: "2026-03-20",
      totalStudents: 48,
      marksEntered: 35,
      status: "Draft",
      locked: false,
      avgScore: 0
    },
    {
      id: 4,
      name: "First Terminal Exam",
      class: "11th",
      section: "A",
      date: "2026-03-12",
      totalStudents: 40,
      marksEntered: 0,
      status: "Not Started",
      locked: false,
      avgScore: 0
    }
  ];

  const classPerformance = [
    { class: "6th", avgScore: 75, passRate: 92 },
    { class: "7th", avgScore: 78, passRate: 88 },
    { class: "8th", avgScore: 72, passRate: 85 },
    { class: "9th", avgScore: 80, passRate: 90 },
    { class: "10th", avgScore: 85, passRate: 95 },
    { class: "11th", avgScore: 79, passRate: 87 },
    { class: "12th", avgScore: 88, passRate: 98 }
  ];

  const subjectPerformance = [
    { subject: "Mathematics", avgScore: 82 },
    { subject: "Science", avgScore: 85 },
    { subject: "English", avgScore: 78 },
    { subject: "Social Studies", avgScore: 80 },
    { subject: "Hindi", avgScore: 75 },
    { subject: "Computer", avgScore: 88 }
  ];

  const topPerformers = [
    {
      rank: 1,
      name: "Aarav Sharma",
      class: "12th",
      percentage: 98.5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      rank: 2,
      name: "Diya Patel",
      class: "12th",
      percentage: 97.8,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      rank: 3,
      name: "Rohan Kumar",
      class: "11th",
      percentage: 96.5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    }
  ];

  const handlePublishResult = () => {
    toast.success("Result published successfully!");
    setPublishConfirmOpen(false);
  };

  const handleLockResult = () => {
    toast.success("Result locked successfully!");
    setLockConfirmOpen(false);
  };

  const handleExcelUpload = () => {
    toast.success("Marks uploaded successfully from Excel!");
    setExcelUploadOpen(false);
  };

  const handleMarkEntry = () => {
    toast.success("Marks saved successfully!");
    setMarkEntryOpen(false);
  };

  const handleGeneratePDF = () => {
    toast.success("PDF report generated successfully!");
  };

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Result Management</h1>
            <p className="text-muted-foreground">Manage exams and student results</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => setExcelUploadOpen(true)}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Excel
            </Button>
            <Button onClick={() => setMarkEntryOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Mark Entry
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge className="bg-success/10 text-success border-0">
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="exams">Exam List</TabsTrigger>
            <TabsTrigger value="top-performers">Top Performers</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="setup">Setup</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Class Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Class-wise Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={classPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="class" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="avgScore" fill="#06B6D4" name="Avg Score" />
                      <Bar dataKey="passRate" fill="#22C55E" name="Pass Rate %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Subject Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={subjectPerformance}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Average Score" dataKey="avgScore" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Exams */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Exams</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exams.slice(0, 3).map((exam) => (
                    <div key={exam.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg ${
                          exam.status === "Published" ? "bg-success/10" :
                          exam.status === "Draft" ? "bg-warning/10" :
                          "bg-muted"
                        } flex items-center justify-center`}>
                          <FileText className={`h-6 w-6 ${
                            exam.status === "Published" ? "text-success" :
                            exam.status === "Draft" ? "text-warning" :
                            "text-muted-foreground"
                          }`} />
                        </div>
                        <div>
                          <h4 className="font-semibold">{exam.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Class {exam.class} - {exam.section} • {new Date(exam.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Progress</p>
                          <p className="font-medium">{exam.marksEntered}/{exam.totalStudents}</p>
                        </div>
                        <Badge className={
                          exam.status === "Published" ? "bg-success" :
                          exam.status === "Draft" ? "bg-warning" :
                          "bg-muted"
                        }>
                          {exam.status}
                        </Badge>
                        {exam.locked && (
                          <Lock className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Exam List Tab */}
          <TabsContent value="exams" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>All Exams</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Classes</SelectItem>
                        <SelectItem value="12th">12th</SelectItem>
                        <SelectItem value="11th">11th</SelectItem>
                        <SelectItem value="10th">10th</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Exam Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Avg Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exams.map((exam) => (
                      <TableRow key={exam.id}>
                        <TableCell className="font-medium">{exam.name}</TableCell>
                        <TableCell>{exam.class} - {exam.section}</TableCell>
                        <TableCell>{new Date(exam.date).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 bg-muted rounded-full h-2 w-24">
                              <div 
                                className="bg-accent h-2 rounded-full"
                                style={{ width: `${(exam.marksEntered / exam.totalStudents) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {exam.marksEntered}/{exam.totalStudents}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {exam.avgScore > 0 ? `${exam.avgScore}%` : "-"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Badge className={
                              exam.status === "Published" ? "bg-success" :
                              exam.status === "Draft" ? "bg-warning" :
                              "bg-muted"
                            }>
                              {exam.status}
                            </Badge>
                            {exam.locked && (
                              <Lock className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {exam.status === "Draft" && (
                              <>
                                <Button size="sm" variant="outline">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button 
                                  size="sm"
                                  onClick={() => {
                                    setSelectedExam(exam);
                                    setPublishConfirmOpen(true);
                                  }}
                                >
                                  Publish
                                </Button>
                              </>
                            )}
                            {exam.status === "Published" && !exam.locked && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedExam(exam);
                                  setLockConfirmOpen(true);
                                }}
                              >
                                <Lock className="h-4 w-4 mr-2" />
                                Lock
                              </Button>
                            )}
                            {exam.status === "Published" && (
                              <Button size="sm" variant="outline" onClick={handleGeneratePDF}>
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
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

          {/* Top Performers Tab */}
          <TabsContent value="top-performers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="h-6 w-6 mr-2 text-warning" />
                  Top 3 Performers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {topPerformers.map((performer) => (
                    <Card key={performer.rank} className={`${
                      performer.rank === 1 ? "border-warning shadow-lg" :
                      performer.rank === 2 ? "border-chart-1" :
                      "border-chart-3"
                    } border-2`}>
                      <CardContent className="pt-6 text-center">
                        <div className="relative inline-block mb-4">
                          <div className="w-24 h-24 rounded-full overflow-hidden mx-auto">
                            <img src={performer.image} alt={performer.name} className="w-full h-full object-cover" />
                          </div>
                          <div className={`absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                            performer.rank === 1 ? "bg-warning" :
                            performer.rank === 2 ? "bg-chart-1" :
                            "bg-chart-3"
                          }`}>
                            {performer.rank}
                          </div>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{performer.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">Class {performer.class}</p>
                        <div className="text-3xl font-bold text-accent">{performer.percentage}%</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* All Top Performers List */}
            <Card>
              <CardHeader>
                <CardTitle>All Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Grade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[...topPerformers, 
                      { rank: 4, name: "Ananya Singh", class: "10th", percentage: 95.8, image: "" },
                      { rank: 5, name: "Vivek Iyer", class: "9th", percentage: 94.2, image: "" }
                    ].map((student) => (
                      <TableRow key={student.rank}>
                        <TableCell>
                          <Badge className={student.rank <= 3 ? "bg-warning" : "bg-muted"}>
                            #{student.rank}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell>{student.class}</TableCell>
                        <TableCell>{student.percentage}%</TableCell>
                        <TableCell>
                          <Badge className="bg-success">A+</Badge>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={[
                      { month: "Sep", score: 75 },
                      { month: "Oct", score: 78 },
                      { month: "Nov", score: 76 },
                      { month: "Dec", score: 82 },
                      { month: "Jan", score: 85 },
                      { month: "Feb", score: 83 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={2} name="Average Score" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                      { grade: "A+", count: 145 },
                      { grade: "A", count: 320 },
                      { grade: "B+", count: 280 },
                      { grade: "B", count: 195 },
                      { grade: "C", count: 85 },
                      { grade: "D", count: 22 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="grade" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#06B6D4" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Setup Tab */}
          <TabsContent value="setup" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Class Setup</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Class Name</Label>
                      <Input placeholder="e.g., 10th, 11th" />
                    </div>
                    <div>
                      <Label>Sections</Label>
                      <Input placeholder="e.g., A, B, C" />
                    </div>
                    <Button className="w-full">Add Class</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject Setup</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Subject Name</Label>
                      <Input placeholder="e.g., Mathematics" />
                    </div>
                    <div>
                      <Label>Max Marks</Label>
                      <Input type="number" placeholder="e.g., 100" />
                    </div>
                    <Button className="w-full">Add Subject</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Teacher Assignment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Select Teacher</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose teacher" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="t1">Dr. Neha Sharma</SelectItem>
                          <SelectItem value="t2">Mr. Vikram Singh</SelectItem>
                          <SelectItem value="t3">Mrs. Anjali Verma</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Assign Subject</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="s1">Mathematics</SelectItem>
                          <SelectItem value="s2">Science</SelectItem>
                          <SelectItem value="s3">English</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Assign Class</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="c1">10th - A</SelectItem>
                          <SelectItem value="c2">10th - B</SelectItem>
                          <SelectItem value="c3">11th - A</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button className="w-full">Assign Teacher</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Mark Entry Dialog */}
        <Dialog open={markEntryOpen} onOpenChange={setMarkEntryOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Mark Entry</DialogTitle>
              <DialogDescription>
                Enter marks for students
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Class</Label>
                  <Select value={markData.class} onValueChange={(value) => setMarkData({...markData, class: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10th">10th</SelectItem>
                      <SelectItem value="11th">11th</SelectItem>
                      <SelectItem value="12th">12th</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Section</Label>
                  <Select value={markData.section} onValueChange={(value) => setMarkData({...markData, section: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select section" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="B">B</SelectItem>
                      <SelectItem value="C">C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Subject</Label>
                  <Select value={markData.subject} onValueChange={(value) => setMarkData({...markData, subject: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="science">Science</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Exam Type</Label>
                  <Select value={markData.examType} onValueChange={(value) => setMarkData({...markData, examType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unit">Unit Test</SelectItem>
                      <SelectItem value="midterm">Mid Term</SelectItem>
                      <SelectItem value="terminal">Terminal Exam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Maximum Marks</Label>
                <Input 
                  type="number"
                  value={markData.maxMarks}
                  onChange={(e) => setMarkData({...markData, maxMarks: e.target.value})}
                  placeholder="e.g., 100"
                />
              </div>

              {/* Student Marks Table */}
              <div className="border rounded-lg p-4 max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Marks Obtained</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <TableRow key={i}>
                        <TableCell>10A0{i}</TableCell>
                        <TableCell>Student {i}</TableCell>
                        <TableCell>
                          <Input type="number" placeholder="0" className="w-24" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setMarkEntryOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleMarkEntry}>
                Save Marks
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Excel Upload Dialog */}
        <Dialog open={excelUploadOpen} onOpenChange={setExcelUploadOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Marks Excel</DialogTitle>
              <DialogDescription>
                Upload an Excel file with student marks
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-accent transition-colors cursor-pointer">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">Excel files only (.xlsx, .xls)</p>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-sm">Excel Format:</h4>
                <p className="text-xs text-muted-foreground mb-2">Columns: Roll No | Student Name | Marks</p>
                <Button variant="link" size="sm" className="p-0 h-auto">
                  <Download className="h-3 w-3 mr-1" />
                  Download Template
                </Button>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setExcelUploadOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleExcelUpload}>
                Upload
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Publish Confirmation Dialog */}
        <Dialog open={publishConfirmOpen} onOpenChange={setPublishConfirmOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Publish Result</DialogTitle>
              <DialogDescription>
                Are you sure you want to publish this result? Students will be able to view their marks.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Once published:</p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                    <li>• Results will be visible to students and parents</li>
                    <li>• Notifications will be sent automatically</li>
                    <li>• You can still edit marks until locked</li>
                  </ul>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setPublishConfirmOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handlePublishResult}>
                <Check className="h-4 w-4 mr-2" />
                Publish Result
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Lock Confirmation Dialog */}
        <Dialog open={lockConfirmOpen} onOpenChange={setLockConfirmOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Lock Result</DialogTitle>
              <DialogDescription>
                Are you sure you want to lock this result? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
              <div className="flex items-start space-x-3">
                <Lock className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-destructive">Warning:</p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                    <li>• Marks cannot be edited after locking</li>
                    <li>• Result will be finalized permanently</li>
                    <li>• Only admin can unlock (if needed)</li>
                  </ul>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setLockConfirmOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleLockResult}>
                <Lock className="h-4 w-4 mr-2" />
                Lock Result
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}