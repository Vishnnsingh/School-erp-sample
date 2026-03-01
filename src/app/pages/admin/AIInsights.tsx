import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Brain, TrendingDown, AlertTriangle, Trophy, Target, Zap, Award, Users } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

// Mock Data
const weakSubjectDetection = [
  { id: 1, student: "Aarav Sharma", class: "10-A", weakSubject: "Mathematics", avgScore: 45, trend: "declining", alert: "high" },
  { id: 2, student: "Diya Patel", class: "9-B", weakSubject: "Science", avgScore: 52, trend: "stable", alert: "medium" },
  { id: 3, student: "Reyansh Joshi", class: "10-A", weakSubject: "English", avgScore: 48, trend: "declining", alert: "high" },
  { id: 4, student: "Ananya Singh", class: "8-C", weakSubject: "Social Studies", avgScore: 55, trend: "improving", alert: "low" },
];

const riskAlerts = [
  { id: 1, student: "Vihaan Kumar", class: "10-A", attendance: 72, hwCompletion: 65, performance: 58, riskLevel: "high", action: "Parent Meeting Required" },
  { id: 2, student: "Isha Verma", class: "9-B", attendance: 85, hwCompletion: 70, performance: 62, riskLevel: "medium", action: "Extra Support Needed" },
  { id: 3, student: "Arjun Reddy", class: "8-C", attendance: 78, hwCompletion: 68, performance: 60, riskLevel: "high", action: "Counseling Recommended" },
];

const topPerformers = [
  { id: 1, student: "Aanya Kapoor", class: "10-A", overallScore: 96.5, subjects: ["Math", "Science", "English"], trend: "improving" },
  { id: 2, student: "Kabir Mehta", class: "9-B", overallScore: 95.2, subjects: ["Science", "Social", "Hindi"], trend: "stable" },
  { id: 3, student: "Sara Khan", class: "10-A", overallScore: 94.8, subjects: ["English", "Math", "Social"], trend: "improving" },
];

const performancePrediction = [
  { month: "Sep", actual: 82, predicted: 84 },
  { month: "Oct", actual: 85, predicted: 86 },
  { month: "Nov", actual: 83, predicted: 85 },
  { month: "Dec", actual: 87, predicted: 88 },
  { month: "Jan", actual: 89, predicted: 90 },
  { month: "Feb", actual: 88, predicted: 91 },
  { month: "Mar", actual: null, predicted: 93 },
];

const subjectWiseRisk = [
  { subject: "Mathematics", atRisk: 12, needsSupport: 18, onTrack: 70 },
  { subject: "Science", atRisk: 8, needsSupport: 15, onTrack: 77 },
  { subject: "English", atRisk: 10, needsSupport: 20, onTrack: 70 },
  { subject: "Social Studies", atRisk: 6, needsSupport: 12, onTrack: 82 },
];

export default function AIInsights() {
  const [selectedClass, setSelectedClass] = useState("all");
  const { isLoading, error, hasPermission } = useModuleStates();

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-6 sticky top-0 z-50 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Brain className="h-8 w-8" />
                <div>
                  <h1 className="text-2xl font-bold">AI Insights Dashboard</h1>
                  <p className="text-white/80 text-sm">Powered by Machine Learning & Analytics</p>
                </div>
              </div>
              <Link to="/admin">
                <Button variant="ghost" className="text-white hover:bg-white/20">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">High Risk Students</p>
                      <h3 className="text-3xl font-bold text-red-600 dark:text-red-400">12</h3>
                      <p className="text-xs text-muted-foreground mt-1">Immediate Action Required</p>
                    </div>
                    <AlertTriangle className="h-12 w-12 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Needs Support</p>
                      <h3 className="text-3xl font-bold text-orange-600 dark:text-orange-400">28</h3>
                      <p className="text-xs text-muted-foreground mt-1">Extra Attention Required</p>
                    </div>
                    <Target className="h-12 w-12 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Top Performers</p>
                      <h3 className="text-3xl font-bold text-green-600 dark:text-green-400">45</h3>
                      <p className="text-xs text-muted-foreground mt-1">Excellent Progress</p>
                    </div>
                    <Trophy className="h-12 w-12 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">AI Accuracy</p>
                      <h3 className="text-3xl font-bold text-purple-600 dark:text-purple-400">94%</h3>
                      <p className="text-xs text-muted-foreground mt-1">Prediction Confidence</p>
                    </div>
                    <Zap className="h-12 w-12 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <Tabs defaultValue="weak-subjects" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="weak-subjects">Weak Subject Detection</TabsTrigger>
              <TabsTrigger value="risk-alerts">Risk Alerts</TabsTrigger>
              <TabsTrigger value="top-performers">Top Performers</TabsTrigger>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
            </TabsList>

            {/* Weak Subject Detection */}
            <TabsContent value="weak-subjects" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI-Detected Weak Subject Analysis</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Students requiring immediate subject-specific intervention
                  </p>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Weak Subject</TableHead>
                        <TableHead>Average Score</TableHead>
                        <TableHead>Trend</TableHead>
                        <TableHead>Alert Level</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {weakSubjectDetection.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.student}</TableCell>
                          <TableCell>{item.class}</TableCell>
                          <TableCell>{item.weakSubject}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={item.avgScore} className="w-20" />
                              <span>{item.avgScore}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={
                              item.trend === "declining" ? "destructive" : 
                              item.trend === "improving" ? "default" : 
                              "secondary"
                            }>
                              {item.trend}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={
                              item.alert === "high" ? "destructive" : 
                              item.alert === "medium" ? "secondary" : 
                              "outline"
                            }>
                              {item.alert}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button size="sm">Assign Tutor</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Risk Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={subjectWiseRisk}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="subject" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="atRisk" fill="#EF4444" name="At Risk" />
                      <Bar dataKey="needsSupport" fill="#F59E0B" name="Needs Support" />
                      <Bar dataKey="onTrack" fill="#10B981" name="On Track" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Risk Alerts */}
            <TabsContent value="risk-alerts" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>High-Risk Student Alerts</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    AI-identified students requiring immediate attention
                  </p>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Attendance</TableHead>
                        <TableHead>HW Completion</TableHead>
                        <TableHead>Performance</TableHead>
                        <TableHead>Risk Level</TableHead>
                        <TableHead>Recommended Action</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {riskAlerts.map((alert) => (
                        <TableRow key={alert.id}>
                          <TableCell className="font-medium">{alert.student}</TableCell>
                          <TableCell>{alert.class}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={alert.attendance} className="w-16" />
                              <span className="text-sm">{alert.attendance}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={alert.hwCompletion} className="w-16" />
                              <span className="text-sm">{alert.hwCompletion}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={alert.performance} className="w-16" />
                              <span className="text-sm">{alert.performance}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={alert.riskLevel === "high" ? "destructive" : "secondary"}>
                              {alert.riskLevel}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{alert.action}</span>
                          </TableCell>
                          <TableCell>
                            <Button size="sm">Take Action</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Top Performers */}
            <TabsContent value="top-performers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI-Detected Top 3 Performers (Auto-Detection)</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Automatically identified high-performing students
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {topPerformers.map((performer, index) => (
                      <motion.div
                        key={performer.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950 border-2 border-yellow-400">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-xl">
                                  #{index + 1}
                                </div>
                                <div>
                                  <h3 className="font-bold text-lg">{performer.student}</h3>
                                  <p className="text-sm text-muted-foreground">{performer.class}</p>
                                </div>
                              </div>
                              <Trophy className="h-8 w-8 text-yellow-500" />
                            </div>
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Overall Score</p>
                                <div className="flex items-center gap-2">
                                  <Progress value={performer.overallScore} className="flex-1" />
                                  <span className="text-2xl font-bold">{performer.overallScore}%</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-2">Strong Subjects</p>
                                <div className="flex flex-wrap gap-1">
                                  {performer.subjects.map((subject, i) => (
                                    <Badge key={i} variant="secondary">{subject}</Badge>
                                  ))}
                                </div>
                              </div>
                              <Badge variant={performer.trend === "improving" ? "default" : "secondary"}>
                                {performer.trend}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Predictions */}
            <TabsContent value="predictions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI Performance Prediction</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Machine learning-based performance forecasting
                  </p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={performancePrediction}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="actual" 
                        stroke="#06B6D4" 
                        strokeWidth={2} 
                        name="Actual Performance"
                        dot={{ r: 5 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="predicted" 
                        stroke="#8B5CF6" 
                        strokeWidth={2} 
                        strokeDasharray="5 5"
                        name="Predicted Performance"
                        dot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                    <p className="text-sm">
                      <strong>AI Prediction:</strong> Based on current trends, overall class performance is predicted to improve by 5% in March. 
                      The model suggests focusing on Mathematics and Science to achieve optimal results.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ModuleWrapper>
  );
}