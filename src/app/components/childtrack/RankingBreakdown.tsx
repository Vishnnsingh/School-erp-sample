import { Trophy, TrendingUp, TrendingDown, Target, Award, Users, Info } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface RankingBreakdownProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RankingBreakdown({ open, onOpenChange }: RankingBreakdownProps) {
  const currentRanking = {
    overall: 5,
    totalStudents: 50,
    percentile: 90,
    previousRank: 7,
    trend: "up"
  };

  const rankingHistory = [
    { month: "Sep", rank: 12, totalStudents: 50 },
    { month: "Oct", rank: 10, totalStudents: 50 },
    { month: "Nov", rank: 8, totalStudents: 50 },
    { month: "Dec", rank: 7, totalStudents: 50 },
    { month: "Jan", rank: 7, totalStudents: 50 },
    { month: "Feb", rank: 5, totalStudents: 50 }
  ];

  const subjectRanks = [
    { subject: "Mathematics", rank: 3, totalStudents: 50, score: 92, classAvg: 78 },
    { subject: "Science", rank: 8, totalStudents: 50, score: 85, classAvg: 82 },
    { subject: "English", rank: 6, totalStudents: 50, score: 88, classAvg: 84 },
    { subject: "Social Studies", rank: 4, totalStudents: 50, score: 90, classAvg: 80 },
    { subject: "Hindi", rank: 7, totalStudents: 50, score: 87, classAvg: 83 }
  ];

  const rankingFactors = [
    { factor: "Exam Scores (60%)", contribution: 88, weight: 60, impact: 52.8 },
    { factor: "Homework (20%)", contribution: 92, weight: 20, impact: 18.4 },
    { factor: "Class Tests (15%)", contribution: 85, weight: 15, impact: 12.75 },
    { factor: "Assignments (5%)", contribution: 90, weight: 5, impact: 4.5 }
  ];

  const gapAnalysis = {
    currentRank: 5,
    targetRank: 3,
    pointsNeeded: 4.5,
    currentScore: 88.45,
    rank3Score: 92.95
  };

  const topRankers = [
    { rank: 1, name: "Vihaan Kumar", score: 95.2, gap: 6.75 },
    { rank: 2, name: "Ananya Singh", score: 92.8, gap: 4.35 },
    { rank: 3, name: "Diya Patel", score: 91.5, gap: 3.05 },
    { rank: 4, name: "Reyansh Joshi", score: 90.3, gap: 1.85 },
    { rank: 5, name: "You", score: 88.45, gap: 0, highlight: true }
  ];

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-yellow-500";
    if (rank === 2) return "bg-gray-400";
    if (rank === 3) return "bg-orange-600";
    if (rank <= 10) return "bg-blue-500";
    return "bg-gray-500";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto" aria-describedby="ranking-description">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Detailed Ranking Analysis
          </DialogTitle>
          <DialogDescription id="ranking-description">
            Complete breakdown of your class ranking and performance
          </DialogDescription>
        </DialogHeader>

        {/* Current Rank Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-2 border-primary">
            <CardContent className="pt-6 text-center">
              <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-4xl font-bold text-primary mb-1">#{currentRanking.overall}</div>
              <div className="text-sm text-muted-foreground">Current Rank</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-4xl font-bold mb-1">{currentRanking.totalStudents}</div>
              <div className="text-sm text-muted-foreground">Total Students</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-4xl font-bold mb-1">{currentRanking.percentile}th</div>
              <div className="text-sm text-muted-foreground">Percentile</div>
            </CardContent>
          </Card>

          <Card className={`border-2 ${
            currentRanking.trend === "up" ? "border-green-200 dark:border-green-800" : 
            currentRanking.trend === "down" ? "border-red-200 dark:border-red-800" : 
            "border-gray-200 dark:border-gray-800"
          }`}>
            <CardContent className="pt-6 text-center">
              {currentRanking.trend === "up" ? (
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
              ) : (
                <TrendingDown className="h-8 w-8 text-red-600 mx-auto mb-2" />
              )}
              <div className={`text-4xl font-bold mb-1 ${
                currentRanking.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {currentRanking.trend === "up" ? "↑" : "↓"} {Math.abs(currentRanking.overall - currentRanking.previousRank)}
              </div>
              <div className="text-sm text-muted-foreground">Movement</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="subjects">Subject Ranks</TabsTrigger>
            <TabsTrigger value="factors">Ranking Factors</TabsTrigger>
            <TabsTrigger value="gap">Gap Analysis</TabsTrigger>
            <TabsTrigger value="toprankers">Top Rankers</TabsTrigger>
          </TabsList>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Ranking Progress Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={rankingHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis reversed domain={[1, 50]} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="rank" stroke="#06B6D4" strokeWidth={3} name="Your Rank" />
                  </LineChart>
                </ResponsiveContainer>

                <div className="grid grid-cols-3 gap-4 mt-6">
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <div className="text-3xl font-bold text-green-600">↑ 7</div>
                      <div className="text-sm text-muted-foreground">Positions Improved</div>
                      <div className="text-xs text-muted-foreground mt-1">Since September</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6 text-center">
                      <div className="text-3xl font-bold text-blue-600">#7</div>
                      <div className="text-sm text-muted-foreground">Best Rank</div>
                      <div className="text-xs text-muted-foreground mt-1">December & January</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6 text-center">
                      <div className="text-3xl font-bold text-purple-600">85%</div>
                      <div className="text-sm text-muted-foreground">Improvement Rate</div>
                      <div className="text-xs text-muted-foreground mt-1">Consistent growth</div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subject Ranks Tab */}
          <TabsContent value="subjects" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subject-wise Class Ranking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subjectRanks.map((subject, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold text-lg">{subject.subject}</div>
                          <div className="text-sm text-muted-foreground">
                            Score: {subject.score}% | Class Avg: {subject.classAvg}%
                          </div>
                        </div>
                        <Badge className={getRankBadgeColor(subject.rank)}>
                          Rank #{subject.rank}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Your Position</span>
                          <span className="font-semibold">{subject.rank} / {subject.totalStudents}</span>
                        </div>
                        <Progress value={((subject.totalStudents - subject.rank + 1) / subject.totalStudents) * 100} />
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Above Class Average</span>
                          <span className={`font-semibold ${subject.score > subject.classAvg ? "text-green-600" : "text-red-600"}`}>
                            {subject.score > subject.classAvg ? "+" : ""}{subject.score - subject.classAvg}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ranking Factors Tab */}
          <TabsContent value="factors" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  What Affects Your Ranking?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rankingFactors.map((factor, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="font-semibold">{factor.factor}</div>
                          <div className="text-sm text-muted-foreground">
                            Your Performance: {factor.contribution}%
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{factor.impact.toFixed(1)}</div>
                          <div className="text-xs text-muted-foreground">Points Added</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Weight in Total Score</span>
                          <span className="font-semibold">{factor.weight}%</span>
                        </div>
                        <Progress value={factor.contribution} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-blue-900 dark:text-blue-100">How Ranking is Calculated</div>
                      <div className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                        Your overall score is calculated by weighing different components. Exam scores have the highest weight (60%), 
                        followed by homework (20%), class tests (15%), and assignments (5%). Your final score determines your class rank.
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gap Analysis Tab */}
          <TabsContent value="gap" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-600" />
                  Gap to Target Rank
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Card className="border-2 border-primary">
                    <CardContent className="pt-6 text-center">
                      <div className="text-sm text-muted-foreground mb-2">Current Rank</div>
                      <div className="text-4xl font-bold text-primary mb-1">#{gapAnalysis.currentRank}</div>
                      <div className="text-lg font-semibold">{gapAnalysis.currentScore}%</div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-purple-200 dark:border-purple-800">
                    <CardContent className="pt-6 text-center">
                      <div className="text-sm text-muted-foreground mb-2">Target Rank</div>
                      <div className="text-4xl font-bold text-purple-600 mb-1">#{gapAnalysis.targetRank}</div>
                      <div className="text-lg font-semibold">{gapAnalysis.rank3Score}%</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800 rounded-lg p-6 text-center">
                  <div className="text-sm text-muted-foreground mb-2">Points Needed to Reach Rank #3</div>
                  <div className="text-5xl font-bold text-purple-600 mb-3">+{gapAnalysis.pointsNeeded}%</div>
                  <div className="text-sm text-purple-800 dark:text-purple-200">
                    You need to improve your overall score by {gapAnalysis.pointsNeeded} percentage points
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="font-semibold mb-2">Recommended Actions:</div>
                  <div className="border rounded-lg p-4 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-green-900 dark:text-green-100">Mathematics</div>
                        <div className="text-sm text-green-800 dark:text-green-200">
                          Improve by 8% to gain 4.8 points (easiest path)
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-blue-900 dark:text-blue-100">Homework Completion</div>
                        <div className="text-sm text-blue-800 dark:text-blue-200">
                          Improve from 92% to 100% to gain 1.6 points
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Top Rankers Tab */}
          <TabsContent value="toprankers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Top 5 Class Rankings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topRankers.map((student) => (
                    <div
                      key={student.rank}
                      className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                        student.highlight
                          ? "bg-primary/10 border-primary"
                          : "bg-card border-border"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Badge className={getRankBadgeColor(student.rank)}>
                          #{student.rank}
                        </Badge>
                        <div>
                          <div className={`font-semibold ${student.highlight ? "text-primary text-lg" : ""}`}>
                            {student.name}
                          </div>
                          {student.highlight && (
                            <div className="text-sm text-muted-foreground">This is you!</div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{student.score}%</div>
                        {!student.highlight && (
                          <div className="text-sm text-muted-foreground">
                            {student.gap.toFixed(2)}% ahead
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
