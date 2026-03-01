import { Brain, TrendingUp, AlertTriangle, Target, Lightbulb, BookOpen, Clock, Award, Zap, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { motion } from "motion/react";

export function AIInsightsDashboard() {
  const aiPredictions = {
    nextExamScore: 87,
    confidence: 92,
    yearEndScore: 88.5,
    improvementPotential: 8,
    riskLevel: "low"
  };

  const weakAreas = [
    { subject: "Mathematics", topic: "Calculus", score: 62, difficulty: "high", priority: 1 },
    { subject: "Physics", topic: "Electromagnetism", score: 68, difficulty: "medium", priority: 2 },
    { subject: "Chemistry", topic: "Organic Chemistry", score: 71, difficulty: "medium", priority: 3 }
  ];

  const strengths = [
    { subject: "English", topic: "Literature", score: 95, mastery: "excellent" },
    { subject: "Computer Science", topic: "Programming", score: 93, mastery: "excellent" },
    { subject: "Mathematics", topic: "Algebra", score: 91, mastery: "excellent" }
  ];

  const studyRecommendations = [
    {
      priority: "high",
      subject: "Mathematics",
      recommendation: "Focus on Calculus - Practice 30 minutes daily",
      estimatedImprovement: 12,
      timeRequired: "2 weeks"
    },
    {
      priority: "medium",
      subject: "Physics",
      recommendation: "Review Electromagnetism basics before moving forward",
      estimatedImprovement: 8,
      timeRequired: "1 week"
    },
    {
      priority: "low",
      subject: "Chemistry",
      recommendation: "Revise Organic Chemistry nomenclature",
      estimatedImprovement: 5,
      timeRequired: "3 days"
    }
  ];

  const learningPattern = [
    { time: "6-8 AM", focus: 85, efficiency: 90, label: "Morning" },
    { time: "9-11 AM", focus: 92, efficiency: 95, label: "Late Morning" },
    { time: "2-4 PM", focus: 65, efficiency: 60, label: "Afternoon" },
    { time: "5-7 PM", focus: 78, efficiency: 82, label: "Evening" },
    { time: "8-10 PM", focus: 88, efficiency: 85, label: "Night" }
  ];

  const performancePrediction = [
    { month: "Mar", predicted: 87, actual: 85, target: 90 },
    { month: "Apr", predicted: 88, actual: null, target: 90 },
    { month: "May", predicted: 89, actual: null, target: 90 },
    { month: "Jun", predicted: 90, actual: null, target: 90 }
  ];

  const skillRadar = [
    { skill: "Problem Solving", score: 88 },
    { skill: "Memory", score: 82 },
    { skill: "Speed", score: 75 },
    { skill: "Accuracy", score: 92 },
    { skill: "Creativity", score: 85 },
    { skill: "Analysis", score: 79 }
  ];

  const getRiskColor = (risk: string) => {
    if (risk === "low") return "text-green-600";
    if (risk === "medium") return "text-yellow-600";
    return "text-red-600";
  };

  const getPriorityColor = (priority: string) => {
    if (priority === "high") return "bg-red-500";
    if (priority === "medium") return "bg-yellow-500";
    return "bg-blue-500";
  };

  return (
    <div className="space-y-6">
      {/* AI Insights Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
          <Brain className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">AI-Powered Insights</h2>
          <p className="text-muted-foreground">Personalized analysis and recommendations</p>
        </div>
      </div>

      {/* AI Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className="border-2 border-purple-200 dark:border-purple-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Target className="h-8 w-8 text-purple-600" />
                <Badge className="bg-purple-600">{aiPredictions.confidence}% Sure</Badge>
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-1">{aiPredictions.nextExamScore}%</div>
              <div className="text-sm text-muted-foreground">Predicted Next Exam</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className="border-2 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <Badge className="bg-blue-600">Year End</Badge>
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-1">{aiPredictions.yearEndScore}%</div>
              <div className="text-sm text-muted-foreground">Expected Final Score</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className="border-2 border-green-200 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Zap className="h-8 w-8 text-green-600" />
                <Badge className="bg-green-600">Potential</Badge>
              </div>
              <div className="text-3xl font-bold text-green-600 mb-1">+{aiPredictions.improvementPotential}%</div>
              <div className="text-sm text-muted-foreground">Improvement Possible</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className={`border-2 ${
            aiPredictions.riskLevel === "low" ? "border-green-200 dark:border-green-800" :
            aiPredictions.riskLevel === "medium" ? "border-yellow-200 dark:border-yellow-800" :
            "border-red-200 dark:border-red-800"
          }`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Shield className="h-8 w-8 text-green-600" />
                <Badge className="bg-green-600">Safe</Badge>
              </div>
              <div className={`text-3xl font-bold ${getRiskColor(aiPredictions.riskLevel)} mb-1 capitalize`}>
                {aiPredictions.riskLevel}
              </div>
              <div className="text-sm text-muted-foreground">Performance Risk</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="weakareas">Weak Areas</TabsTrigger>
          <TabsTrigger value="strengths">Strengths</TabsTrigger>
          <TabsTrigger value="patterns">Learning Pattern</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
        </TabsList>

        {/* Recommendations Tab */}
        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                AI-Generated Study Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studyRecommendations.map((rec, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Badge className={getPriorityColor(rec.priority)}>
                          {rec.priority.toUpperCase()} PRIORITY
                        </Badge>
                        <span className="font-semibold">{rec.subject}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Est. Improvement</div>
                        <div className="text-lg font-bold text-green-600">+{rec.estimatedImprovement}%</div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-2">{rec.recommendation}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4" />
                      <span>Time Required: {rec.timeRequired}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Weak Areas Tab */}
        <TabsContent value="weakareas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Areas Needing Attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weakAreas.map((area, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-semibold text-lg">{area.subject}</div>
                        <div className="text-sm text-muted-foreground">{area.topic}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">{area.score}%</div>
                        <Badge variant="outline" className="mt-1">
                          Priority #{area.priority}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Current Performance</span>
                        <span className="text-muted-foreground">{area.score}%</span>
                      </div>
                      <Progress value={area.score} className="h-2" />
                      <div className="flex items-center justify-between text-sm">
                        <span>Difficulty Level</span>
                        <Badge className={
                          area.difficulty === "high" ? "bg-red-500" :
                          area.difficulty === "medium" ? "bg-yellow-500" : "bg-green-500"
                        }>
                          {area.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Strengths Tab */}
        <TabsContent value="strengths" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-500" />
                Your Strong Areas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {strengths.map((strength, index) => (
                  <Card key={index} className="border-2 border-green-200 dark:border-green-800">
                    <CardContent className="pt-6 text-center">
                      <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="font-semibold text-lg mb-1">{strength.subject}</div>
                      <div className="text-sm text-muted-foreground mb-3">{strength.topic}</div>
                      <div className="text-3xl font-bold text-green-600 mb-2">{strength.score}%</div>
                      <Badge className="bg-green-600">{strength.mastery}</Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Skill Assessment Radar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={skillRadar}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="skill" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Your Skills" dataKey="score" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Learning Pattern Tab */}
        <TabsContent value="patterns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                Your Learning Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={learningPattern}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="focus" fill="#8B5CF6" name="Focus Level %" />
                  <Bar dataKey="efficiency" fill="#06B6D4" name="Learning Efficiency %" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 space-y-3">
                <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-green-900 dark:text-green-100">AI Insight</div>
                      <div className="text-sm text-green-800 dark:text-green-200 mt-1">
                        You learn best between 9-11 AM. Schedule important study sessions during this time for maximum retention.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="font-semibold text-blue-900 dark:text-blue-100">Recommended Study Time</div>
                      <div className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                        Optimal study duration: 45-50 minutes with 10 minute breaks. Your focus drops after 55 minutes.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value="predictions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                Performance Predictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performancePrediction}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="actual" stroke="#10B981" strokeWidth={2} name="Actual Score" />
                  <Line type="monotone" dataKey="predicted" stroke="#8B5CF6" strokeWidth={2} strokeDasharray="5 5" name="AI Predicted" />
                  <Line type="monotone" dataKey="target" stroke="#F59E0B" strokeWidth={2} strokeDasharray="3 3" name="Target" />
                </LineChart>
              </ResponsiveContainer>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="border rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Probability to reach 90%</div>
                  <div className="flex items-center gap-2">
                    <Progress value={75} className="flex-1" />
                    <span className="font-bold">75%</span>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Success Likelihood</div>
                  <div className="flex items-center gap-2">
                    <Progress value={82} className="flex-1" />
                    <span className="font-bold">82%</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Target className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div>
                    <div className="font-semibold text-purple-900 dark:text-purple-100">AI Prediction Analysis</div>
                    <div className="text-sm text-purple-800 dark:text-purple-200 mt-1">
                      Based on your current trajectory, you're expected to achieve 89% by May. To reach your 90% target, 
                      focus on Mathematics (Calculus) and Physics (Electromagnetism) as recommended above.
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
