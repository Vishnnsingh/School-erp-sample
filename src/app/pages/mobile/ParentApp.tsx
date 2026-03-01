import { useState } from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Home,
  BookOpen,
  Award,
  MessageSquare,
  User,
  Bell,
  IndianRupee,
  Calendar,
  TrendingUp,
  ChevronRight,
  Settings,
  Moon,
  Sun,
  LogOut,
  Download,
  CreditCard,
  Mail,
  Phone,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Trophy,
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

// Mock Data
const studentInfo = {
  name: "Aarav Sharma",
  class: "10-A",
  rollNo: "15",
  parentName: "Mr. Rajesh Sharma",
  overallScore: 88.5,
  rank: 5,
  attendance: 94,
};

const notifications = [
  { id: 1, title: "Fee Payment Due", message: "Last installment due on March 15", time: "2h ago", unread: true, type: "payment" },
  { id: 2, title: "Parent-Teacher Meeting", message: "Scheduled for March 5 at 10 AM", time: "5h ago", unread: true, type: "meeting" },
  { id: 3, title: "Exam Schedule Released", message: "Final exams from March 20-30", time: "1d ago", unread: false, type: "exam" },
  { id: 4, title: "Sports Day Event", message: "Annual sports day on March 10", time: "2d ago", unread: false, type: "event" },
];

const performanceData = [
  { month: "Sep", score: 82 },
  { month: "Oct", score: 85 },
  { month: "Nov", score: 83 },
  { month: "Dec", score: 87 },
  { month: "Jan", score: 89 },
  { month: "Feb", score: 88 },
];

const subjectPerformance = [
  { subject: "Math", score: 92, rank: 3 },
  { subject: "Science", score: 88, rank: 5 },
  { subject: "English", score: 85, rank: 8 },
  { subject: "Social", score: 90, rank: 4 },
  { subject: "Hindi", score: 87, rank: 6 },
];

const radarData = [
  { subject: "Math", score: 92 },
  { subject: "Science", score: 88 },
  { subject: "English", score: 85 },
  { subject: "Social", score: 90 },
  { subject: "Hindi", score: 87 },
];

const homeworkCompletion = [
  { subject: "Mathematics", completed: 45, total: 48, percentage: 94 },
  { subject: "Science", completed: 40, total: 42, percentage: 95 },
  { subject: "English", completed: 33, total: 38, percentage: 87 },
  { subject: "Social Studies", completed: 32, total: 35, percentage: 91 },
];

const attendanceData = [
  { month: "Sep", present: 22, absent: 1 },
  { month: "Oct", present: 24, absent: 0 },
  { month: "Nov", present: 20, absent: 2 },
  { month: "Dec", present: 21, absent: 1 },
  { month: "Jan", present: 23, absent: 1 },
  { month: "Feb", present: 22, absent: 0 },
];

const teachers = [
  { name: "Mrs. Sharma", subject: "Mathematics", avatar: "MS" },
  { name: "Mr. Kumar", subject: "Science", avatar: "MK" },
  { name: "Ms. Patel", subject: "English", avatar: "MP" },
];

const feeDetails = {
  totalFees: 125000,
  paidFees: 85000,
  pendingFees: 40000,
  dueDate: "March 15, 2026",
};

export default function ParentApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFeePayment, setShowFeePayment] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);
  const [unreadCount, setUnreadCount] = useState(notifications.filter(n => n.unread).length);

  const handlePayment = () => {
    toast.success("Payment initiated! Redirecting to payment gateway...");
    setShowFeePayment(false);
  };

  const handleFeedback = () => {
    toast.success("Feedback submitted successfully!");
    setShowFeedback(false);
  };

  const renderHomeScreen = () => (
    <div className="space-y-4">
      {/* Student Info Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-700 dark:to-purple-700 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
              {studentInfo.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-lg">{studentInfo.name}</h2>
              <p className="text-sm text-white/80">{studentInfo.class} • Roll: {studentInfo.rollNo}</p>
            </div>
          </div>
          <Trophy className="h-8 w-8 text-yellow-300" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 rounded-lg p-2 text-center">
            <p className="text-2xl font-bold">{studentInfo.overallScore}%</p>
            <p className="text-xs text-white/80">Score</p>
          </div>
          <div className="bg-white/20 rounded-lg p-2 text-center">
            <p className="text-2xl font-bold">#{studentInfo.rank}</p>
            <p className="text-xs text-white/80">Rank</p>
          </div>
          <div className="bg-white/20 rounded-lg p-2 text-center">
            <p className="text-2xl font-bold">{studentInfo.attendance}%</p>
            <p className="text-xs text-white/80">Attendance</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setShowFeePayment(true)}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
                  <IndianRupee className="h-5 w-5 text-orange-600 dark:text-orange-300" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Pending</p>
                  <p className="text-lg font-bold">₹{(feeDetails.pendingFees / 1000).toFixed(0)}k</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setShowAttendance(true)}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                  <Calendar className="h-5 w-5 text-green-600 dark:text-green-300" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Attendance</p>
                  <p className="text-lg font-bold">{studentInfo.attendance}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setActiveTab("homework")}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                  <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Homework</p>
                  <p className="text-lg font-bold">91%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setShowFeedback(true)}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                  <MessageSquare className="h-5 w-5 text-purple-600 dark:text-purple-300" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Feedback</p>
                  <p className="text-lg font-bold">4.5★</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Performance Overview */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Performance Trend</h3>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={performanceData}>
              <Line type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={2} dot={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis hide />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Updates */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Recent Updates</h3>
            <Button size="sm" variant="ghost" onClick={() => setShowNotifications(true)}>
              View All
            </Button>
          </div>
          <div className="space-y-2">
            {notifications.slice(0, 3).map((notif) => (
              <Card key={notif.id} className={notif.unread ? "border-primary" : ""}>
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      notif.type === "payment" ? "bg-orange-100 dark:bg-orange-950" :
                      notif.type === "meeting" ? "bg-blue-100 dark:bg-blue-950" :
                      "bg-green-100 dark:bg-green-950"
                    }`}>
                      <Bell className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{notif.title}</h4>
                      <p className="text-xs text-muted-foreground">{notif.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderHomeworkScreen = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Homework Status</h2>

      {/* Overall Stats */}
      <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
        <CardContent className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-1">Overall Completion</p>
          <h3 className="text-4xl font-bold">91%</h3>
          <p className="text-xs text-muted-foreground mt-1">Excellent Performance!</p>
        </CardContent>
      </Card>

      {/* Subject-wise Homework */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Subject-wise Status</h3>
          <div className="space-y-3">
            {homeworkCompletion.map((subject) => (
              <div key={subject.subject}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{subject.subject}</span>
                  <Badge variant="secondary">{subject.percentage}%</Badge>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <Progress value={subject.percentage} className="flex-1" />
                  <span className="text-xs text-muted-foreground">
                    {subject.completed}/{subject.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Homework Chart */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Completion Chart</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={homeworkCompletion}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" tick={{ fontSize: 9 }} angle={-15} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="percentage" fill="#06B6D4" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );

  const renderResultScreen = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Results & Performance</h2>

      {/* Overall Score */}
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Overall Score</p>
              <h3 className="text-4xl font-bold">{studentInfo.overallScore}%</h3>
              <p className="text-sm text-muted-foreground mt-1">Rank #{studentInfo.rank} in class</p>
            </div>
            <Trophy className="h-16 w-16 text-yellow-500" />
          </div>
        </CardContent>
      </Card>

      {/* Performance Trend */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Performance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#06B6D4" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Radar Chart */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#06B6D4"
                fill="#06B6D4"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Subject Scores */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Subject Scores</h3>
          <div className="space-y-3">
            {subjectPerformance.map((subject) => (
              <div key={subject.subject} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div className="flex-1">
                  <p className="font-medium">{subject.subject}</p>
                  <p className="text-xs text-muted-foreground">Rank #{subject.rank}</p>
                </div>
                <Badge className="text-lg">{subject.score}%</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderChatScreen = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Teachers</h2>

      {teachers.map((teacher) => (
        <motion.div
          key={teacher.name}
          whileTap={{ scale: 0.98 }}
        >
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {teacher.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{teacher.name}</h3>
                  <p className="text-sm text-muted-foreground">{teacher.subject}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}

      <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <MessageSquare className="h-5 w-5 text-blue-600 mt-1" />
            <div>
              <h4 className="font-semibold mb-1">Need to contact a teacher?</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Send a message or schedule a meeting through the chat feature.
              </p>
              <Button size="sm" className="w-full">
                <MessageSquare className="h-4 w-4 mr-2" />
                Start Conversation
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProfileScreen = () => (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950 dark:to-blue-950">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold mb-3">
              {studentInfo.parentName.charAt(0)}
            </div>
            <h2 className="text-xl font-bold">{studentInfo.parentName}</h2>
            <p className="text-sm text-muted-foreground">Parent of {studentInfo.name}</p>
            <Badge variant="secondary" className="mt-2">Class {studentInfo.class}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Menu Items */}
      <div className="space-y-2">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowAttendance(true)}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-green-600" />
                <span className="font-medium">Attendance Record</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowFeePayment(true)}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <IndianRupee className="h-5 w-5 text-orange-600" />
                <span className="font-medium">Fee Payment</span>
              </div>
              <Badge variant="destructive">₹40k Pending</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowFeedback(true)}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-yellow-600" />
                <span className="font-medium">Submit Feedback</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Settings</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsDarkMode(!isDarkMode)}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isDarkMode ? (
                  <Sun className="h-5 w-5 text-yellow-600" />
                ) : (
                  <Moon className="h-5 w-5 text-indigo-600" />
                )}
                <span className="font-medium">Dark Mode</span>
              </div>
              <div className={`w-12 h-6 rounded-full transition-colors ${
                isDarkMode ? "bg-primary" : "bg-gray-300"
              } relative cursor-pointer`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  isDarkMode ? "translate-x-7" : "translate-x-1"
                }`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <LogOut className="h-5 w-5 text-red-600" />
                <span className="font-medium text-red-600">Logout</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark bg-gray-900" : "bg-gray-50"} pb-20`}>
      {/* Mobile App Container */}
      <div className="max-w-md mx-auto h-screen flex flex-col">
        {/* Top Bar */}
        <div className="bg-card border-b px-4 py-3 sticky top-0 z-50">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold">Parent App</h1>
            <Button
              size="icon"
              variant="ghost"
              className="relative"
              onClick={() => setShowNotifications(true)}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "home" && renderHomeScreen()}
              {activeTab === "homework" && renderHomeworkScreen()}
              {activeTab === "result" && renderResultScreen()}
              {activeTab === "chat" && renderChatScreen()}
              {activeTab === "profile" && renderProfileScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-card border-t fixed bottom-0 left-0 right-0 max-w-md mx-auto">
          <div className="flex items-center justify-around px-2 py-3">
            {[
              { id: "home", icon: Home, label: "Home" },
              { id: "homework", icon: BookOpen, label: "Homework" },
              { id: "result", icon: Award, label: "Result" },
              { id: "chat", icon: MessageSquare, label: "Teachers" },
              { id: "profile", icon: User, label: "Profile" },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground"
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Notifications Dialog */}
        <Dialog open={showNotifications} onOpenChange={setShowNotifications}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Notifications</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notifications.map((notif) => (
                <Card key={notif.id} className={notif.unread ? "border-primary" : ""}>
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        notif.type === "payment" ? "bg-orange-100 dark:bg-orange-950" :
                        notif.type === "meeting" ? "bg-blue-100 dark:bg-blue-950" :
                        notif.type === "exam" ? "bg-purple-100 dark:bg-purple-950" :
                        "bg-green-100 dark:bg-green-950"
                      }`}>
                        <Bell className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-sm">{notif.title}</h4>
                            <p className="text-xs text-muted-foreground">{notif.message}</p>
                          </div>
                          {notif.unread && (
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setUnreadCount(0);
                  toast.success("All notifications marked as read");
                }}
              >
                Mark All Read
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Fee Payment Dialog */}
        <Dialog open={showFeePayment} onOpenChange={setShowFeePayment}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Fee Payment</DialogTitle>
              <DialogDescription>Complete your pending fee payment</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-secondary p-4 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total Fees:</span>
                  <span className="font-semibold">₹{feeDetails.totalFees.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Paid:</span>
                  <span className="font-semibold text-green-600">₹{feeDetails.paidFees.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-sm font-semibold">Pending:</span>
                  <span className="text-xl font-bold text-orange-600">₹{feeDetails.pendingFees.toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground">Due Date: {feeDetails.dueDate}</p>
              </div>

              <div>
                <label className="text-sm font-medium">Payment Method</label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                    <SelectItem value="netbanking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">Amount</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  defaultValue={feeDetails.pendingFees}
                  className="mt-1"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowFeePayment(false)}>
                Cancel
              </Button>
              <Button onClick={handlePayment}>
                <CreditCard className="h-4 w-4 mr-2" />
                Pay Now
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Feedback Dialog */}
        <Dialog open={showFeedback} onOpenChange={setShowFeedback}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Submit Feedback</DialogTitle>
              <DialogDescription>Share your thoughts about your child's education</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Category</label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="teaching">Teaching Quality</SelectItem>
                    <SelectItem value="homework">Homework</SelectItem>
                    <SelectItem value="facilities">Facilities</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">Rating</label>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <Button key={rating} variant="outline" size="sm">
                      <Star className="h-4 w-4" />
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Your Feedback</label>
                <Textarea placeholder="Share your thoughts..." rows={4} className="mt-1" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowFeedback(false)}>
                Cancel
              </Button>
              <Button onClick={handleFeedback}>Submit Feedback</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Attendance Dialog */}
        <Dialog open={showAttendance} onOpenChange={setShowAttendance}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Attendance Record</DialogTitle>
              <DialogDescription>Monthly attendance overview</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Overall Attendance</p>
                  <h3 className="text-4xl font-bold text-green-600 dark:text-green-400">{studentInfo.attendance}%</h3>
                  <p className="text-xs text-muted-foreground mt-1">Excellent!</p>
                </CardContent>
              </Card>

              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="present" fill="#10B981" name="Present" />
                  <Bar dataKey="absent" fill="#EF4444" name="Absent" />
                </BarChart>
              </ResponsiveContainer>

              <div className="space-y-2">
                {attendanceData.map((record, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-secondary rounded-lg">
                    <span className="text-sm font-medium">{record.month}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="bg-green-500 text-xs">
                        {record.present}P
                      </Badge>
                      <Badge variant="destructive" className="text-xs">
                        {record.absent}A
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
