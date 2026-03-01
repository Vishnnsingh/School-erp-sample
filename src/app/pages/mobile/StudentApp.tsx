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
  Home,
  BookOpen,
  Award,
  MessageSquare,
  User,
  Bell,
  Upload,
  CheckCircle,
  Clock,
  TrendingUp,
  Calendar,
  Star,
  Trophy,
  Zap,
  ChevronRight,
  Settings,
  Moon,
  Sun,
  LogOut,
  Camera,
  File,
  Send,
  Search,
  Filter,
  Target,
  Medal,
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

// Mock Data
const studentInfo = {
  name: "Aarav Sharma",
  class: "10-A",
  rollNo: "15",
  avatar: "AS",
  xp: 2450,
  level: 12,
  nextLevelXP: 3000,
  rank: 5,
};

const notifications = [
  { id: 1, title: "New Homework Assigned", message: "Mathematics - Ex 3.1 Q1-10", time: "5m ago", unread: true, type: "homework" },
  { id: 2, title: "Test Results Published", message: "Your Science test results are now available", time: "1h ago", unread: true, type: "result" },
  { id: 3, title: "Parent-Teacher Meeting", message: "Scheduled for tomorrow at 10 AM", time: "2h ago", unread: false, type: "event" },
  { id: 4, title: "Badge Earned! 🏆", message: "Congratulations! You earned 'Math Master' badge", time: "1d ago", unread: false, type: "achievement" },
];

const homeworkList = [
  { id: 1, subject: "Mathematics", topic: "Linear Equations", homework: "Ex 3.1 Q1-10", dueDate: "Mar 2", status: "pending", xp: 50 },
  { id: 2, subject: "Science", topic: "Chemical Reactions", homework: "Chapter 5 Questions", dueDate: "Mar 3", status: "submitted", xp: 50 },
  { id: 3, subject: "English", topic: "Essay Writing", homework: "500 words essay", dueDate: "Mar 1", status: "completed", xp: 75 },
];

const badges = [
  { id: 1, name: "Early Bird", icon: "🌅", earned: true, progress: 10, total: 10 },
  { id: 2, name: "Perfect Week", icon: "⭐", earned: true, progress: 7, total: 7 },
  { id: 3, name: "Math Master", icon: "🔢", earned: false, progress: 3, total: 5 },
  { id: 4, name: "Science Genius", icon: "🔬", earned: false, progress: 8, total: 12 },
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
  { subject: "Math", score: 92 },
  { subject: "Science", score: 88 },
  { subject: "English", score: 85 },
  { subject: "Social", score: 90 },
  { subject: "Hindi", score: 87 },
];

const attendanceData = [
  { month: "Sep", present: 22, absent: 1 },
  { month: "Oct", present: 24, absent: 0 },
  { month: "Nov", present: 20, absent: 2 },
  { month: "Dec", present: 21, absent: 1 },
  { month: "Jan", present: 23, absent: 1 },
  { month: "Feb", present: 22, absent: 0 },
];

const chatMessages = [
  { id: 1, sender: "Mrs. Sharma", message: "Great work on your last assignment!", time: "10:30 AM", avatar: "MS" },
  { id: 2, sender: "You", message: "Thank you, ma'am!", time: "10:32 AM", avatar: "AS", isMe: true },
  { id: 3, sender: "Mr. Kumar", message: "Don't forget to submit your science project", time: "Yesterday", avatar: "MK" },
];

export default function StudentApp() {
  const [activeTab, setActiveTab] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [uploadHomeworkOpen, setUploadHomeworkOpen] = useState(false);
  const [selectedHomework, setSelectedHomework] = useState<any>(null);
  const [showBadges, setShowBadges] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);
  const [unreadCount, setUnreadCount] = useState(notifications.filter(n => n.unread).length);

  const xpPercentage = (studentInfo.xp / studentInfo.nextLevelXP) * 100;

  const handleUploadHomework = () => {
    toast.success(`Homework uploaded! +${selectedHomework?.xp} XP earned!`, {
      icon: "⚡",
    });
    setUploadHomeworkOpen(false);
  };

  const renderHomeScreen = () => (
    <div className="space-y-4">
      {/* Header with XP */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-cyan-700 dark:to-blue-700 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
              {studentInfo.avatar}
            </div>
            <div>
              <h2 className="font-bold text-lg">{studentInfo.name}</h2>
              <p className="text-sm text-white/80">{studentInfo.class} • Roll No: {studentInfo.rollNo}</p>
            </div>
          </div>
          <Badge className="bg-white/20 text-white border-white/30">
            Level {studentInfo.level}
          </Badge>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Progress to Level {studentInfo.level + 1}</span>
            <span>{studentInfo.xp} / {studentInfo.nextLevelXP} XP</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercentage}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-yellow-400"
            />
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setShowAttendance(true)}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
                  <Calendar className="h-5 w-5 text-green-600 dark:text-green-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">94%</p>
                  <p className="text-xs text-muted-foreground">Attendance</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setActiveTab("result")}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                  <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">#{studentInfo.rank}</p>
                  <p className="text-xs text-muted-foreground">Class Rank</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setActiveTab("homework")}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
                  <BookOpen className="h-5 w-5 text-orange-600 dark:text-orange-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-xs text-muted-foreground">Pending HW</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileTap={{ scale: 0.95 }} onClick={() => setShowBadges(true)}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                  <Award className="h-5 w-5 text-purple-600 dark:text-purple-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{badges.filter(b => b.earned).length}</p>
                  <p className="text-xs text-muted-foreground">Badges</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Today's Homework */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Today's Homework</h3>
            <Button size="sm" variant="ghost" onClick={() => setActiveTab("homework")}>
              View All
            </Button>
          </div>
          <div className="space-y-2">
            {homeworkList.slice(0, 2).map((hw) => (
              <Card key={hw.id} className={hw.status === "pending" ? "border-orange-200 dark:border-orange-800" : ""}>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{hw.subject}</p>
                      <p className="text-xs text-muted-foreground">{hw.homework}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{hw.dueDate}</Badge>
                        <Badge variant="secondary" className="text-xs">+{hw.xp} XP</Badge>
                      </div>
                    </div>
                    {hw.status === "pending" && (
                      <Button size="sm" onClick={() => {
                        setSelectedHomework(hw);
                        setUploadHomeworkOpen(true);
                      }}>
                        <Upload className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Quick View */}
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
    </div>
  );

  const renderHomeworkScreen = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">My Homework</h2>
        <Button size="sm" variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      {homeworkList.map((hw) => (
        <motion.div
          key={hw.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className={
              hw.status === "completed"
                ? "border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800"
                : hw.status === "submitted"
                ? "border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800"
                : "border-orange-200 bg-orange-50 dark:bg-orange-950 dark:border-orange-800"
            }
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{hw.subject}</h4>
                    <Badge
                      variant={
                        hw.status === "completed"
                          ? "default"
                          : hw.status === "submitted"
                          ? "secondary"
                          : "outline"
                      }
                      className="text-xs"
                    >
                      {hw.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{hw.topic}</p>
                  <p className="text-sm font-medium">{hw.homework}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Due {hw.dueDate}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-yellow-600 dark:text-yellow-400">
                    <Zap className="h-4 w-4" />
                    <span>+{hw.xp} XP</span>
                  </div>
                </div>
                {hw.status === "pending" && (
                  <Button
                    size="sm"
                    onClick={() => {
                      setSelectedHomework(hw);
                      setUploadHomeworkOpen(true);
                    }}
                  >
                    <Upload className="h-3 w-3 mr-1" />
                    Upload
                  </Button>
                )}
                {hw.status === "completed" && (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  const renderResultScreen = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Results & Performance</h2>

      {/* Overall Performance */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Overall Score</p>
              <h3 className="text-4xl font-bold">88.5%</h3>
              <p className="text-sm text-muted-foreground mt-1">Class Rank #{studentInfo.rank}</p>
            </div>
            <Trophy className="h-16 w-16 text-yellow-500" />
          </div>
        </CardContent>
      </Card>

      {/* Performance Chart */}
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

      {/* Subject Performance Radar */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={subjectPerformance}>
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
              <div key={subject.subject}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{subject.subject}</span>
                  <Badge variant="secondary">{subject.score}%</Badge>
                </div>
                <Progress value={subject.score} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderChatScreen = () => (
    <div className="space-y-4 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Messages</h2>
        <Button size="sm" variant="ghost">
          <Search className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 space-y-3">
        {chatMessages.map((chat) => (
          <motion.div
            key={chat.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    chat.isMe ? "bg-primary text-primary-foreground" : "bg-secondary"
                  }`}>
                    {chat.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm">{chat.sender}</p>
                      <span className="text-xs text-muted-foreground">{chat.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{chat.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-2">
        <Input placeholder="Type a message..." />
        <Button size="icon">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderProfileScreen = () => (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950 dark:to-blue-950">
        <CardContent className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold mb-3">
              {studentInfo.avatar}
            </div>
            <h2 className="text-2xl font-bold">{studentInfo.name}</h2>
            <p className="text-muted-foreground">{studentInfo.class} • Roll No: {studentInfo.rollNo}</p>
            <div className="flex gap-2 mt-3">
              <Badge>Level {studentInfo.level}</Badge>
              <Badge variant="secondary">{studentInfo.xp} XP</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="space-y-2">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowBadges(true)}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-purple-600" />
                <span className="font-medium">My Badges</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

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
            <h1 className="text-lg font-bold">Student App</h1>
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
              { id: "chat", icon: MessageSquare, label: "Chat" },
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

        {/* Notifications Drawer */}
        <Dialog open={showNotifications} onOpenChange={setShowNotifications}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Notifications</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <Card className={notif.unread ? "border-primary" : ""}>
                    <CardContent className="p-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            notif.type === "homework"
                              ? "bg-orange-100 text-orange-600 dark:bg-orange-950"
                              : notif.type === "result"
                              ? "bg-blue-100 text-blue-600 dark:bg-blue-950"
                              : notif.type === "achievement"
                              ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-950"
                              : "bg-green-100 text-green-600 dark:bg-green-950"
                          }`}
                        >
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
                </motion.div>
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

        {/* Upload Homework Dialog */}
        <Dialog open={uploadHomeworkOpen} onOpenChange={setUploadHomeworkOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Upload Homework</DialogTitle>
              <DialogDescription>
                {selectedHomework && `${selectedHomework.subject} - ${selectedHomework.topic}`}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  {selectedHomework?.homework}
                </p>
              </div>
              <div>
                <Textarea placeholder="Enter your homework or notes..." rows={4} />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Camera className="h-4 w-4 mr-2" />
                  Camera
                </Button>
                <Button variant="outline" className="flex-1">
                  <File className="h-4 w-4 mr-2" />
                  File
                </Button>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-950 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-600" />
                  <p className="text-sm font-medium">
                    You'll earn +{selectedHomework?.xp} XP for completing this!
                  </p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setUploadHomeworkOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUploadHomework}>
                <Upload className="h-4 w-4 mr-2" />
                Submit
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Badges Modal */}
        <Dialog open={showBadges} onOpenChange={setShowBadges}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>My Badges</DialogTitle>
              <DialogDescription>Collect badges by achieving milestones</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              {badges.map((badge) => (
                <motion.div
                  key={badge.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card
                    className={
                      badge.earned
                        ? "border-2 border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950"
                        : "opacity-60 grayscale"
                    }
                  >
                    <CardContent className="p-4 text-center">
                      <div className="text-4xl mb-2">{badge.icon}</div>
                      <h4 className="font-semibold text-sm mb-1">{badge.name}</h4>
                      {!badge.earned && (
                        <div className="space-y-1">
                          <Progress value={(badge.progress / badge.total) * 100} />
                          <p className="text-xs text-muted-foreground">
                            {badge.progress}/{badge.total}
                          </p>
                        </div>
                      )}
                      {badge.earned && (
                        <Badge className="bg-yellow-500 text-white text-xs">Earned!</Badge>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Attendance Modal */}
        <Dialog open={showAttendance} onOpenChange={setShowAttendance}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Attendance Record</DialogTitle>
              <DialogDescription>Your monthly attendance overview</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">Overall Attendance</p>
                  <h3 className="text-4xl font-bold text-green-600 dark:text-green-400">94%</h3>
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
