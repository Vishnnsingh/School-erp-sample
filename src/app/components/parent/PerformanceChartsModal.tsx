import { TrendingUp, Download, Filter, Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface PerformanceChartsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PerformanceChartsModal({ open, onOpenChange }: PerformanceChartsModalProps) {
  const monthlyPerformance = [
    { month: "Sep", math: 85, science: 82, english: 88, average: 85 },
    { month: "Oct", math: 88, science: 85, english: 90, average: 87.7 },
    { month: "Nov", math: 86, science: 83, english: 87, average: 85.3 },
    { month: "Dec", math: 90, science: 87, english: 92, average: 89.7 },
    { month: "Jan", math: 89, science: 86, english: 91, average: 88.7 },
    { month: "Feb", math: 92, science: 88, english: 93, average: 91 }
  ];

  const subjectComparison = [
    { subject: "Math", current: 92, previous: 89, target: 95, classAvg: 78 },
    { subject: "Science", current: 88, previous: 86, target: 90, classAvg: 82 },
    { subject: "English", current: 93, previous: 91, target: 95, classAvg: 84 },
    { subject: "Social", current: 90, previous: 88, target: 92, classAvg: 80 },
    { subject: "Hindi", current: 87, previous: 86, target: 90, classAvg: 83 }
  ];

  const performanceVsAttendance = [
    { month: "Sep", score: 85, attendance: 92 },
    { month: "Oct", score: 87.7, attendance: 94 },
    { month: "Nov", score: 85.3, attendance: 89 },
    { month: "Dec", score: 89.7, attendance: 91 },
    { month: "Jan", score: 88.7, attendance: 95 },
    { month: "Feb", score: 91, attendance: 94 }
  ];

  const homeworkVsPerformance = [
    { subject: "Math", homework: 94, performance: 92, correlation: 0.92 },
    { subject: "Science", homework: 95, performance: 88, correlation: 0.85 },
    { subject: "English", homework: 87, performance: 93, correlation: 0.78 },
    { subject: "Social", homework: 91, performance: 90, correlation: 0.88 },
    { subject: "Hindi", homework: 93, performance: 87, correlation: 0.81 }
  ];

  const testScoreTrends = [
    { test: "Unit 1", math: 85, science: 82, english: 88 },
    { test: "Unit 2", math: 87, science: 84, english: 90 },
    { test: "Midterm", math: 90, science: 87, english: 92 },
    { test: "Unit 3", math: 91, science: 88, english: 93 },
    { test: "Unit 4", math: 92, science: 89, english: 94 }
  ];

  const gradeDistribution = [
    { grade: "A+", count: 3, percentage: 60 },
    { grade: "A", count: 2, percentage: 40 },
    { grade: "B+", count: 0, percentage: 0 },
    { grade: "B", count: 0, percentage: 0 },
    { grade: "C", count: 0, percentage: 0 }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto" aria-describedby="performance-description">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Detailed Performance Analytics
          </DialogTitle>
          <DialogDescription id="performance-description">
            Comprehensive performance charts and insights
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Select defaultValue="6months">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Charts
          </Button>
        </div>

        <Tabs defaultValue="trends" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
            <TabsTrigger value="correlations">Correlations</TabsTrigger>
            <TabsTrigger value="tests">Tests</TabsTrigger>
            <TabsTrigger value="distribution">Distribution</TabsTrigger>
          </TabsList>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Trend (6 Months)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={monthlyPerformance}>
                    <defs>
                      <linearGradient id="colorAverage" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="average" stroke="#06B6D4" fillOpacity={1} fill="url(#colorAverage)" name="Overall Average" />
                    <Line type="monotone" dataKey="math" stroke="#F59E0B" strokeWidth={2} name="Mathematics" />
                    <Line type="monotone" dataKey="science" stroke="#10B981" strokeWidth={2} name="Science" />
                    <Line type="monotone" dataKey="english" stroke="#8B5CF6" strokeWidth={2} name="English" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-1">+6%</div>
                    <div className="text-sm text-muted-foreground">6-Month Improvement</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-1">91%</div>
                    <div className="text-sm text-muted-foreground">Current Average</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-purple-600 mb-1">5</div>
                    <div className="text-sm text-muted-foreground">Subjects Above 85%</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Subjects Tab */}
          <TabsContent value="subjects" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject-wise Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={subjectComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="classAvg" fill="#94A3B8" name="Class Average" />
                    <Bar dataKey="previous" fill="#F59E0B" name="Previous Month" />
                    <Bar dataKey="current" fill="#06B6D4" name="Current Month" />
                    <Bar dataKey="target" fill="#10B981" name="Target" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6 space-y-3">
                  {subjectComparison.map((subject, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="font-medium w-20">{subject.subject}</div>
                        <Badge className={subject.current >= subject.target ? "bg-green-600" : "bg-yellow-600"}>
                          {subject.current}%
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <span className="text-muted-foreground">Change: </span>
                          <span className={subject.current > subject.previous ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                            {subject.current > subject.previous ? "+" : ""}{subject.current - subject.previous}%
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Above Avg: </span>
                          <span className="font-semibold">+{subject.current - subject.classAvg}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Correlations Tab */}
          <TabsContent value="correlations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Attendance vs Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={performanceVsAttendance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" domain={[0, 100]} />
                    <YAxis yAxisId="right" orientation="right" domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="score" fill="#06B6D4" name="Performance Score %" />
                    <Line yAxisId="right" type="monotone" dataKey="attendance" stroke="#10B981" strokeWidth={3} name="Attendance %" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Homework Completion vs Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={homeworkVsPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="homework" fill="#8B5CF6" name="Homework Completion %" />
                    <Bar dataKey="performance" fill="#06B6D4" name="Performance Score %" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">Correlation Insight:</div>
                  <div className="text-sm text-muted-foreground">
                    Strong positive correlation (0.85 average) between homework completion and exam performance. 
                    Students who complete more homework tend to score higher in exams.
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tests Tab */}
          <TabsContent value="tests" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Test Score Progression</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={testScoreTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="test" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="math" stroke="#F59E0B" strokeWidth={3} name="Mathematics" />
                    <Line type="monotone" dataKey="science" stroke="#10B981" strokeWidth={3} name="Science" />
                    <Line type="monotone" dataKey="english" stroke="#8B5CF6" strokeWidth={3} name="English" />
                  </LineChart>
                </ResponsiveContainer>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  <Card className="border-2 border-yellow-200 dark:border-yellow-800">
                    <CardContent className="pt-6 text-center">
                      <div className="text-sm text-muted-foreground mb-1">Mathematics</div>
                      <div className="text-3xl font-bold text-yellow-600">92%</div>
                      <div className="text-xs text-green-600 mt-1">+7% from Unit 1</div>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-green-200 dark:border-green-800">
                    <CardContent className="pt-6 text-center">
                      <div className="text-sm text-muted-foreground mb-1">Science</div>
                      <div className="text-3xl font-bold text-green-600">89%</div>
                      <div className="text-xs text-green-600 mt-1">+7% from Unit 1</div>
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-purple-200 dark:border-purple-800">
                    <CardContent className="pt-6 text-center">
                      <div className="text-sm text-muted-foreground mb-1">English</div>
                      <div className="text-3xl font-bold text-purple-600">94%</div>
                      <div className="text-xs text-green-600 mt-1">+6% from Unit 1</div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Distribution Tab */}
          <TabsContent value="distribution" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Grade Distribution (Current Year)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={gradeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="grade" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#06B6D4" name="Number of Subjects" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="border rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Most Common Grade</div>
                    <div className="text-3xl font-bold text-primary">A+</div>
                    <div className="text-sm text-muted-foreground mt-1">3 out of 5 subjects</div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Average Grade</div>
                    <div className="text-3xl font-bold text-green-600">A+</div>
                    <div className="text-sm text-muted-foreground mt-1">90.4% overall average</div>
                  </div>
                </div>

                <div className="mt-6 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="font-semibold text-green-900 dark:text-green-100 mb-2">Excellent Performance!</div>
                  <div className="text-sm text-green-800 dark:text-green-200">
                    Your child is performing exceptionally well with 60% of grades at A+ level. 
                    Consistent performance across all subjects with no grade below A.
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
