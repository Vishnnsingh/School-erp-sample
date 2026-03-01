import { TrendingUp, TrendingDown, Minus, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { motion } from "motion/react";

export function ComparisonDashboard() {
  const monthlyComparison = {
    current: { month: "February", score: 88, rank: 5, attendance: 94 },
    previous: { month: "January", score: 85, rank: 7, attendance: 92 },
    change: { score: +3, rank: -2, attendance: +2 }
  };

  const subjectComparison = [
    { subject: "Mathematics", current: 92, previous: 88, target: 95, change: +4 },
    { subject: "Science", current: 85, previous: 87, target: 90, change: -2 },
    { subject: "English", current: 88, previous: 85, target: 90, change: +3 },
    { subject: "Social Studies", current: 90, previous: 88, target: 92, change: +2 },
    { subject: "Hindi", current: 87, previous: 86, target: 90, change: +1 }
  ];

  const peerComparison = {
    yourScore: 88,
    classAverage: 82,
    topScore: 95,
    yourPercentile: 82
  };

  const timelineData = [
    { month: "Sep", score: 82, classAvg: 78, target: 85 },
    { month: "Oct", score: 85, classAvg: 79, target: 85 },
    { month: "Nov", score: 83, classAvg: 80, target: 85 },
    { month: "Dec", score: 87, classAvg: 81, target: 87 },
    { month: "Jan", score: 85, classAvg: 82, target: 88 },
    { month: "Feb", score: 88, classAvg: 82, target: 90 }
  ];

  const termComparison = [
    { term: "Term 1", score: 83, rank: 8, attendance: 91 },
    { term: "Term 2", score: 88, rank: 5, attendance: 94 }
  ];

  const homeworkComparison = {
    thisMonth: { completed: 45, assigned: 48, percentage: 94 },
    lastMonth: { completed: 42, assigned: 46, percentage: 91 },
    change: +3
  };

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

  const getTrendBg = (change: number) => {
    if (change > 0) return "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800";
    if (change < 0) return "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800";
    return "bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Performance Comparison</h2>
          <p className="text-muted-foreground">Track your progress over time</p>
        </div>
        <Select defaultValue="monthly">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="term">Term-wise</SelectItem>
            <SelectItem value="yearly">Yearly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Monthly Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className={`border ${getTrendBg(monthlyComparison.change.score)}`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">Overall Score</div>
                <Badge className={monthlyComparison.change.score > 0 ? "bg-green-600" : "bg-red-600"}>
                  {monthlyComparison.change.score > 0 ? "+" : ""}{monthlyComparison.change.score}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">{monthlyComparison.previous.month}</div>
                  <div className="text-2xl font-bold">{monthlyComparison.previous.score}%</div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">{monthlyComparison.current.month}</div>
                  <div className="text-2xl font-bold text-primary">{monthlyComparison.current.score}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className={`border ${getTrendBg(monthlyComparison.change.rank)}`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">Class Rank</div>
                <Badge className={monthlyComparison.change.rank < 0 ? "bg-green-600" : "bg-red-600"}>
                  {monthlyComparison.change.rank < 0 ? "↑" : "↓"} {Math.abs(monthlyComparison.change.rank)} positions
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">{monthlyComparison.previous.month}</div>
                  <div className="text-2xl font-bold">#{monthlyComparison.previous.rank}</div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">{monthlyComparison.current.month}</div>
                  <div className="text-2xl font-bold text-primary">#{monthlyComparison.current.rank}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className={`border ${getTrendBg(monthlyComparison.change.attendance)}`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-muted-foreground">Attendance</div>
                <Badge className={monthlyComparison.change.attendance > 0 ? "bg-green-600" : "bg-red-600"}>
                  {monthlyComparison.change.attendance > 0 ? "+" : ""}{monthlyComparison.change.attendance}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">{monthlyComparison.previous.month}</div>
                  <div className="text-2xl font-bold">{monthlyComparison.previous.attendance}%</div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">{monthlyComparison.current.month}</div>
                  <div className="text-2xl font-bold text-primary">{monthlyComparison.current.attendance}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="subjects" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="subjects">Subjects</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="peer">Peer Comparison</TabsTrigger>
          <TabsTrigger value="terms">Term-wise</TabsTrigger>
          <TabsTrigger value="homework">Homework</TabsTrigger>
        </TabsList>

        {/* Subjects Tab */}
        <TabsContent value="subjects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="previous" fill="#94A3B8" name="Last Month" />
                  <Bar dataKey="current" fill="#06B6D4" name="This Month" />
                  <Bar dataKey="target" fill="#F59E0B" name="Target" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 space-y-3">
                {subjectComparison.map((subject, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-32 font-medium">{subject.subject}</div>
                      <div className="flex items-center gap-3 flex-1">
                        <div className="text-sm text-muted-foreground">
                          {subject.previous}%
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <div className="text-lg font-bold text-primary">
                          {subject.current}%
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Target</div>
                        <div className="font-semibold">{subject.target}%</div>
                      </div>
                      <div className={`flex items-center gap-1 font-bold ${getTrendColor(subject.change)}`}>
                        {getTrendIcon(subject.change)}
                        {Math.abs(subject.change)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>6-Month Performance Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={3} name="Your Score" />
                  <Line type="monotone" dataKey="classAvg" stroke="#94A3B8" strokeWidth={2} name="Class Average" />
                  <Line type="monotone" dataKey="target" stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                </LineChart>
              </ResponsiveContainer>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold text-green-600">+6%</div>
                    <div className="text-sm text-muted-foreground">6-Month Growth</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold text-blue-600">+6%</div>
                    <div className="text-sm text-muted-foreground">Above Class Avg</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold text-yellow-600">2%</div>
                    <div className="text-sm text-muted-foreground">Below Target</div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Peer Comparison Tab */}
        <TabsContent value="peer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance vs Class</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Class Average</span>
                    <span className="font-bold">{peerComparison.classAverage}%</span>
                  </div>
                  <div className="h-8 bg-muted rounded-lg relative">
                    <div 
                      className="h-full bg-gray-400 rounded-lg"
                      style={{ width: `${peerComparison.classAverage}%` }}
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-primary">Your Score</span>
                    <span className="font-bold text-primary">{peerComparison.yourScore}%</span>
                  </div>
                  <div className="h-8 bg-muted rounded-lg relative">
                    <div 
                      className="h-full bg-primary rounded-lg"
                      style={{ width: `${peerComparison.yourScore}%` }}
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Top Score</span>
                    <span className="font-bold">{peerComparison.topScore}%</span>
                  </div>
                  <div className="h-8 bg-muted rounded-lg relative">
                    <div 
                      className="h-full bg-yellow-500 rounded-lg"
                      style={{ width: `${peerComparison.topScore}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <Card className="border-2 border-primary">
                    <CardContent className="pt-6 text-center">
                      <div className="text-4xl font-bold text-primary mb-2">{peerComparison.yourPercentile}th</div>
                      <div className="text-sm text-muted-foreground">Your Percentile</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Better than {peerComparison.yourPercentile}% of class
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-green-200 dark:border-green-800">
                    <CardContent className="pt-6 text-center">
                      <div className="text-4xl font-bold text-green-600 mb-2">
                        +{peerComparison.yourScore - peerComparison.classAverage}%
                      </div>
                      <div className="text-sm text-muted-foreground">Above Average</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Keep up the good work!
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Terms Tab */}
        <TabsContent value="terms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Term-wise Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {termComparison.map((term, index) => (
                  <Card key={index} className="border-2">
                    <CardContent className="pt-6">
                      <div className="text-center mb-4">
                        <Badge className="mb-2">{term.term}</Badge>
                        <div className="text-3xl font-bold text-primary">{term.score}%</div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Rank</span>
                          <span className="font-semibold">#{term.rank}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Attendance</span>
                          <span className="font-semibold">{term.attendance}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-6 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-semibold text-green-900 dark:text-green-100">Great Progress!</div>
                    <div className="text-sm text-green-800 dark:text-green-200 mt-1">
                      You improved by {termComparison[1].score - termComparison[0].score}% from Term 1 to Term 2 
                      and moved up {termComparison[0].rank - termComparison[1].rank} positions in class ranking.
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Homework Tab */}
        <TabsContent value="homework" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Homework Completion Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground mb-2">Last Month</div>
                    <div className="text-3xl font-bold mb-2">{homeworkComparison.lastMonth.percentage}%</div>
                    <div className="text-sm text-muted-foreground">
                      {homeworkComparison.lastMonth.completed}/{homeworkComparison.lastMonth.assigned} completed
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary">
                  <CardContent className="pt-6">
                    <div className="text-sm text-muted-foreground mb-2">This Month</div>
                    <div className="text-3xl font-bold text-primary mb-2">{homeworkComparison.thisMonth.percentage}%</div>
                    <div className="text-sm text-muted-foreground">
                      {homeworkComparison.thisMonth.completed}/{homeworkComparison.thisMonth.assigned} completed
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-semibold text-blue-900 dark:text-blue-100">
                      Improvement: +{homeworkComparison.change}%
                    </div>
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                      Your homework completion rate has improved this month. Great work!
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
