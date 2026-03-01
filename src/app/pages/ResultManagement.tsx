import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Progress } from "../components/ui/progress";
import { Award, LogIn, Eye, Download, Trophy, TrendingUp, BookOpen, FileText } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function ResultManagement() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ rollNo: "", dob: "" });
  const [loginType, setLoginType] = useState<"student" | "parent">("student");
  const navigate = useNavigate();

  // Mock student data
  const studentData = {
    name: "Aarav Sharma",
    class: "10-A",
    rollNo: "15",
    admissionNo: "STU12345",
    session: "2025-26"
  };

  const examResults = [
    {
      exam: "Mid Term - December 2025",
      date: "2025-12-20",
      status: "Published",
      percentage: 88.5,
      rank: 5,
      subjects: [
        { name: "Mathematics", marks: 92, maxMarks: 100, grade: "A+" },
        { name: "Science", marks: 88, maxMarks: 100, grade: "A" },
        { name: "English", marks: 85, maxMarks: 100, grade: "A" },
        { name: "Social Studies", marks: 90, maxMarks: 100, grade: "A+" },
        { name: "Hindi", marks: 87, maxMarks: 100, grade: "A" }
      ]
    },
    {
      exam: "Unit Test 2 - November 2025",
      date: "2025-11-15",
      status: "Published",
      percentage: 86.2,
      rank: 6,
      subjects: [
        { name: "Mathematics", marks: 88, maxMarks: 100, grade: "A" },
        { name: "Science", marks: 85, maxMarks: 100, grade: "A" },
        { name: "English", marks: 83, maxMarks: 100, grade: "B+" },
        { name: "Social Studies", marks: 88, maxMarks: 100, grade: "A" },
        { name: "Hindi", marks: 87, maxMarks: 100, grade: "A" }
      ]
    }
  ];

  const subjectAnalysis = examResults[0].subjects.map(sub => ({
    subject: sub.name.split(' ')[0],
    score: (sub.marks / sub.maxMarks) * 100
  }));

  const performanceData = [
    { exam: "Unit 1", score: 82 },
    { exam: "Unit 2", score: 86 },
    { exam: "Mid Term", score: 88.5 }
  ];

  const handleLogin = () => {
    if (!loginData.rollNo || !loginData.dob) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success("Login successful!");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ rollNo: "", dob: "" });
    toast.info("Logged out successfully");
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "bg-green-600";
    if (grade.startsWith("B")) return "bg-blue-600";
    if (grade.startsWith("C")) return "bg-yellow-600";
    return "bg-gray-600";
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl"
        >
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-accent text-lg px-4 py-1">Result Management</Badge>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Result Portal
            </h1>
            <p className="text-muted-foreground text-lg">
              View your academic performance and exam results
            </p>
          </div>

          <Card className="border-2 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">Login to View Results</CardTitle>
              <CardDescription>Enter your credentials to access your results</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={loginType} onValueChange={(v) => setLoginType(v as any)} className="mb-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="student">Student Login</TabsTrigger>
                  <TabsTrigger value="parent">Parent Login</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="rollNo">
                    {loginType === "student" ? "Roll Number" : "Student Admission Number"}
                  </Label>
                  <Input
                    id="rollNo"
                    placeholder={loginType === "student" ? "Enter your roll number" : "Enter admission number"}
                    value={loginData.rollNo}
                    onChange={(e) => setLoginData({ ...loginData, rollNo: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={loginData.dob}
                    onChange={(e) => setLoginData({ ...loginData, dob: e.target.value })}
                  />
                </div>

                <Button onClick={handleLogin} className="w-full" size="lg">
                  <LogIn className="mr-2 h-5 w-5" />
                  Login to View Results
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" asChild>
                    <Link to="/parent/login">Parent Dashboard</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/admin">Admin Panel</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Need help? Contact your school administrator</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-6 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Result Portal</h1>
                <p className="text-primary-foreground/80 text-sm">Session {studentData.session}</p>
              </div>
            </div>
            <Button variant="ghost" onClick={handleLogout} className="text-primary-foreground hover:bg-white/20">
              Logout
            </Button>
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
                    {studentData.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{studentData.name}</h2>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant="secondary">Class {studentData.class}</Badge>
                      <Badge variant="outline">Roll No: {studentData.rollNo}</Badge>
                      <Badge variant="outline">Adm No: {studentData.admissionNo}</Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 justify-end mb-2">
                    <Trophy className="h-6 w-6 text-yellow-500" />
                    <span className="text-3xl font-bold">{examResults[0].percentage}%</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Latest Result: Rank #{examResults[0].rank}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <Badge className="bg-blue-600">{examResults.length}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Total Exams</p>
                <p className="text-3xl font-bold">{examResults.length}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <Trophy className="h-8 w-8 text-yellow-600" />
                  <Badge className="bg-yellow-600">Best</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Best Rank</p>
                <p className="text-3xl font-bold">#{examResults[0].rank}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                  <Badge className="bg-green-600">+2.3%</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Average Score</p>
                <p className="text-3xl font-bold">87.4%</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="h-8 w-8 text-purple-600" />
                  <Badge className="bg-purple-600">5</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Subjects</p>
                <p className="text-3xl font-bold">5</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <Tabs defaultValue="results" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="results">Exam Results</TabsTrigger>
            <TabsTrigger value="analysis">Performance Analysis</TabsTrigger>
            <TabsTrigger value="downloads">Downloads</TabsTrigger>
          </TabsList>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6">
            {examResults.map((exam, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{exam.exam}</CardTitle>
                        <CardDescription>Published on {new Date(exam.date).toLocaleDateString()}</CardDescription>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="bg-green-600">{exam.status}</Badge>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <Card className="bg-primary/5">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="text-4xl font-bold text-primary mb-2">{exam.percentage}%</div>
                            <div className="text-sm text-muted-foreground">Overall Percentage</div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card className="bg-yellow-500/10">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <div className="text-4xl font-bold text-yellow-600 mb-2">#{exam.rank}</div>
                            <div className="text-sm text-muted-foreground">Class Rank</div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Subject</TableHead>
                          <TableHead>Marks Obtained</TableHead>
                          <TableHead>Maximum Marks</TableHead>
                          <TableHead>Percentage</TableHead>
                          <TableHead>Grade</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {exam.subjects.map((subject, subIndex) => (
                          <TableRow key={subIndex}>
                            <TableCell className="font-medium">{subject.name}</TableCell>
                            <TableCell>{subject.marks}</TableCell>
                            <TableCell>{subject.maxMarks}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Progress value={(subject.marks / subject.maxMarks) * 100} className="w-20" />
                                <span>{((subject.marks / subject.maxMarks) * 100).toFixed(0)}%</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={getGradeColor(subject.grade)}>{subject.grade}</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={subjectAnalysis}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Score %" dataKey="score" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="exam" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="score" fill="#06B6D4" name="Score %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Downloads Tab */}
          <TabsContent value="downloads" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Download Result Documents</CardTitle>
                <CardDescription>Download your exam results and certificates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {examResults.map((exam, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <div>
                          <div className="font-semibold">{exam.exam}</div>
                          <div className="text-sm text-muted-foreground">{exam.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download PDF
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
