import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface ComparisonAnalyticsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ComparisonAnalytics({ open, onOpenChange }: ComparisonAnalyticsProps) {
  const examComparison = [
    {
      subject: "Mathematics",
      exam1: 82,
      exam2: 85,
      change: 3
    },
    {
      subject: "Physics",
      exam1: 78,
      exam2: 76,
      change: -2
    },
    {
      subject: "Chemistry",
      exam1: 80,
      exam2: 84,
      change: 4
    },
    {
      subject: "English",
      exam1: 85,
      exam2: 87,
      change: 2
    },
    {
      subject: "Computer",
      exam1: 88,
      exam2: 90,
      change: 2
    }
  ];

  const classComparison = [
    { class: "12-A", midterm: 85, final: 88 },
    { class: "12-B", midterm: 82, final: 86 },
    { class: "11-A", midterm: 80, final: 83 },
    { class: "11-B", midterm: 78, final: 81 },
    { class: "10-A", midterm: 75, final: 79 },
    { class: "10-B", midterm: 73, final: 77 }
  ];

  const trendData = [
    { month: "Aug", class12: 78, class11: 75, class10: 72 },
    { month: "Sep", class12: 80, class11: 77, class10: 74 },
    { month: "Oct", class12: 82, class11: 79, class10: 76 },
    { month: "Nov", class12: 84, class11: 81, class10: 78 },
    { month: "Dec", class12: 85, class11: 82, class10: 79 },
    { month: "Jan", class12: 87, class11: 84, class10: 81 },
    { month: "Feb", class12: 88, class11: 85, class10: 82 }
  ];

  const studentComparison = [
    {
      name: "Aarav Sharma",
      midterm: 95,
      final: 98,
      improvement: 3
    },
    {
      name: "Diya Patel",
      midterm: 98,
      final: 97,
      improvement: -1
    },
    {
      name: "Rohan Kumar",
      midterm: 92,
      final: 96,
      improvement: 4
    },
    {
      name: "Ananya Singh",
      midterm: 90,
      final: 95,
      improvement: 5
    }
  ];

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-muted-foreground";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto" aria-describedby="comparison-description">
        <DialogHeader>
          <DialogTitle>Comparison Analytics</DialogTitle>
          <DialogDescription id="comparison-description">
            Compare performance across exams, classes, and time periods
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="exams" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="exams">Exam Comparison</TabsTrigger>
            <TabsTrigger value="classes">Class Comparison</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="students">Student Progress</TabsTrigger>
          </TabsList>

          {/* Exam Comparison Tab */}
          <TabsContent value="exams" className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <Select defaultValue="midterm">
                  <SelectTrigger>
                    <SelectValue placeholder="Select first exam" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="midterm">Mid Term Exam</SelectItem>
                    <SelectItem value="unit1">Unit Test 1</SelectItem>
                    <SelectItem value="unit2">Unit Test 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-center px-4 text-muted-foreground">vs</div>
              <div className="flex-1">
                <Select defaultValue="final">
                  <SelectTrigger>
                    <SelectValue placeholder="Select second exam" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="final">Final Exam</SelectItem>
                    <SelectItem value="unit3">Unit Test 3</SelectItem>
                    <SelectItem value="preboard">Pre Board</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Subject-wise Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={examComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="exam1" fill="#06B6D4" name="Mid Term" />
                    <Bar dataKey="exam2" fill="#22C55E" name="Final Exam" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Change Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {examComparison.map((subject, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="font-medium">{subject.subject}</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Mid Term → Final</div>
                          <div className="font-semibold">{subject.exam1}% → {subject.exam2}%</div>
                        </div>
                        <div className={`flex items-center gap-1 font-semibold ${getTrendColor(subject.change)}`}>
                          {getTrendIcon(subject.change)}
                          {Math.abs(subject.change)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-1">+2.2%</div>
                    <div className="text-sm text-muted-foreground">Average Improvement</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success mb-1">4</div>
                    <div className="text-sm text-muted-foreground">Subjects Improved</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-warning mb-1">1</div>
                    <div className="text-sm text-muted-foreground">Subjects Declined</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Class Comparison Tab */}
          <TabsContent value="classes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Class-wise Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={classComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="midterm" fill="#06B6D4" name="Mid Term" />
                    <Bar dataKey="final" fill="#22C55E" name="Final Exam" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Best Performing Class</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">12-A</div>
                    <div className="text-2xl font-semibold mb-1">88%</div>
                    <Badge className="bg-success">+3% from mid-term</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Most Improved Class</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-success mb-2">10-B</div>
                    <div className="text-2xl font-semibold mb-1">77%</div>
                    <Badge className="bg-warning">+4% improvement</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends (Last 7 Months)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[60, 100]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="class12" stroke="#06B6D4" strokeWidth={2} name="Class 12" />
                    <Line type="monotone" dataKey="class11" stroke="#22C55E" strokeWidth={2} name="Class 11" />
                    <Line type="monotone" dataKey="class10" stroke="#F59E0B" strokeWidth={2} name="Class 10" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Class 12 Trend</div>
                      <div className="text-2xl font-bold text-primary">+10%</div>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Class 11 Trend</div>
                      <div className="text-2xl font-bold text-primary">+9%</div>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Class 10 Trend</div>
                      <div className="text-2xl font-bold text-primary">+10%</div>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-green-900 dark:text-green-100">Consistent Improvement</div>
                      <div className="text-sm text-green-800 dark:text-green-200">All classes showing upward trend over the academic year</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-blue-900 dark:text-blue-100">Strong Performance</div>
                      <div className="text-sm text-blue-800 dark:text-blue-200">Class 12 leading with highest average (88%)</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-purple-900 dark:text-purple-100">Steady Growth</div>
                      <div className="text-sm text-purple-800 dark:text-purple-200">Average 10% improvement across all classes</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Student Progress Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Students Progress Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {studentComparison.map((student, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-semibold">{student.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Mid Term: {student.midterm}% → Final: {student.final}%
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className={`text-lg font-bold ${getTrendColor(student.improvement)}`}>
                            {student.improvement > 0 ? "+" : ""}{student.improvement}%
                          </div>
                          <div className="text-xs text-muted-foreground">Change</div>
                        </div>
                        {getTrendIcon(student.improvement)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Most Improved Student</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">Ananya Singh</div>
                    <div className="text-4xl font-bold text-success mb-2">+5%</div>
                    <div className="text-sm text-muted-foreground">90% → 95%</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Consistent Performer</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">Aarav Sharma</div>
                    <div className="text-4xl font-bold text-primary mb-2">98%</div>
                    <div className="text-sm text-muted-foreground">Maintained Top Rank</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
