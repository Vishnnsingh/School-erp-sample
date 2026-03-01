import { 
  Users, 
  GraduationCap, 
  IndianRupee, 
  TrendingUp, 
  AlertCircle, 
  Award,
  LayoutDashboard,
  BookOpen,
  Bus,
  MessageSquare,
  FileText,
  Brain,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Home,
  LogOut
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Progress } from "../../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";
import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { useAuth } from "../../contexts/AuthContext";

export default function AdminDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isLoading, error, hasPermission } = useModuleStates();
  const navigate = useNavigate();
  const { setUserRole, logout } = useAuth();

  // Auto-login as admin when visiting admin dashboard
  useEffect(() => {
    setUserRole('admin');
  }, [setUserRole]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const stats = [
    {
      title: "Total Students",
      value: "2,547",
      change: "+12%",
      icon: Users,
      color: "bg-chart-1"
    },
    {
      title: "Attendance",
      value: "94.2%",
      change: "+2.5%",
      icon: TrendingUp,
      color: "bg-chart-2"
    },
    {
      title: "Fee Collection",
      value: "₹45.2L",
      change: "+18%",
      icon: IndianRupee,
      color: "bg-chart-3"
    },
    {
      title: "Homework Completion",
      value: "87.5%",
      change: "+5.2%",
      icon: BookOpen,
      color: "bg-chart-4"
    }
  ];

  const classPerformance = [
    { class: "Class 6", score: 85 },
    { class: "Class 7", score: 88 },
    { class: "Class 8", score: 82 },
    { class: "Class 9", score: 90 },
    { class: "Class 10", score: 92 },
    { class: "Class 11", score: 86 },
    { class: "Class 12", score: 94 }
  ];

  const subjectPerformance = [
    { month: "Sep", Math: 85, Science: 88, English: 82, Social: 80 },
    { month: "Oct", Math: 87, Science: 90, English: 84, Social: 82 },
    { month: "Nov", Math: 88, Science: 89, English: 86, Social: 84 },
    { month: "Dec", Math: 90, Science: 92, English: 88, Social: 86 },
    { month: "Jan", Math: 89, Science: 91, English: 87, Social: 85 },
    { month: "Feb", Math: 92, Science: 93, English: 90, Social: 88 }
  ];

  const teacherRatings = [
    { name: "Excellent", value: 45, color: "#22C55E" },
    { name: "Good", value: 35, color: "#06B6D4" },
    { name: "Average", value: 15, color: "#F59E0B" },
    { name: "Needs Improvement", value: 5, color: "#EF4444" }
  ];

  const topPerformers = [
    { name: "Aarav Sharma", class: "12th", score: 98.5, trend: "up" },
    { name: "Diya Patel", class: "12th", score: 97.8, trend: "up" },
    { name: "Rohan Kumar", class: "11th", score: 96.5, trend: "stable" },
    { name: "Ananya Singh", class: "10th", score: 97.2, trend: "up" },
    { name: "Ishaan Verma", class: "9th", score: 95.8, trend: "down" }
  ];

  const alerts = [
    { type: "warning", message: "Fee pending for 45 students", time: "2h ago" },
    { type: "info", message: "Parent-Teacher meeting tomorrow", time: "5h ago" },
    { type: "success", message: "Monthly report generated", time: "1d ago" }
  ];

  const quickLinks = [
    { name: "Students", icon: Users, href: "/admin/students" },
    { name: "Teachers", icon: GraduationCap, href: "/admin/teachers" },
    { name: "Result Management", icon: Award, href: "/admin/results" },
    { name: "Child Track AI", icon: Brain, href: "/admin/child-track" },
    { name: "Fees", icon: IndianRupee, href: "/admin/fees" },
    { name: "Transport", icon: Bus, href: "/admin/transport" },
    { name: "Content Manager", icon: FileText, href: "/admin/content-manager" },
    { name: "Feedback", icon: MessageSquare, href: "/admin/feedback" },
  ];

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="flex h-screen bg-background">
        {/* Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-sidebar text-sidebar-foreground transition-all duration-300 flex flex-col border-r border-sidebar-border`}>
          {/* Logo */}
          <div className="h-16 flex items-center justify-center border-b border-sidebar-border">
            {!sidebarCollapsed && (
              <div className="flex items-center space-x-2">
                <div className="h-10 w-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                  <span className="text-sidebar-primary-foreground text-xl font-bold">SCH</span>
                </div>
                <span className="font-bold text-lg">Admin</span>
              </div>
            )}
            {sidebarCollapsed && (
              <div className="h-10 w-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <span className="text-sidebar-primary-foreground text-xl font-bold">S</span>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            {quickLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'px-4'} py-3 mb-1 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                    : 'hover:bg-sidebar-accent'
                }`}
              >
                <item.icon className="h-5 w-5" />
                {!sidebarCollapsed && (
                  <span className="ml-3 text-sm">{item.name}</span>
                )}
              </a>
            ))}
          </nav>

          {/* Toggle Button */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="h-12 border-t border-sidebar-border hover:bg-sidebar-accent transition-colors flex items-center justify-center"
          >
            <ChevronRight className={`h-5 w-5 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`} />
          </button>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 bg-card border-b flex items-center justify-between px-6">
            <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="text-sm text-muted-foreground">Welcome back, Admin</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search..." 
                  className="pl-10 w-64"
                />
              </div>
              
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
              </Button>

              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/')}
                title="Go to Home"
              >
                <Home className="h-4 w-4 mr-2" />
                <span className="hidden lg:inline">Home</span>
              </Button>

              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span className="hidden lg:inline">Logout</span>
              </Button>

              <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-white font-semibold">
                AD
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="flex-1 overflow-y-auto p-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {stats.map((stat) => (
                <Card key={stat.title} className="hover:shadow-lg transition-shadow">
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

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Class Performance Chart */}
              <Card className="lg:col-span-2">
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
                      <Bar dataKey="score" fill="#06B6D4" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Top Performers */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Performers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topPerformers.map((student, index) => (
                      <div key={student.name} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{student.name}</p>
                            <p className="text-xs text-muted-foreground">{student.class}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{student.score}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Subject Performance Trend */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Subject-wise Performance Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={subjectPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="Math" stroke="#06B6D4" strokeWidth={2} />
                      <Line type="monotone" dataKey="Science" stroke="#22C55E" strokeWidth={2} />
                      <Line type="monotone" dataKey="English" stroke="#F59E0B" strokeWidth={2} />
                      <Line type="monotone" dataKey="Social" stroke="#8B5CF6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Teacher Ratings */}
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Ratings</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={teacherRatings}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {teacherRatings.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-4">
                    {teacherRatings.map((rating) => (
                      <div key={rating.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center">
                          <div 
                            className="w-3 h-3 rounded-full mr-2" 
                            style={{ backgroundColor: rating.color }}
                          />
                          <span>{rating.name}</span>
                        </div>
                        <span className="font-semibold">{rating.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alerts & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Alerts & Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {alerts.map((alert, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                        <AlertCircle className={`h-5 w-5 mt-0.5 ${
                          alert.type === 'warning' ? 'text-warning' :
                          alert.type === 'success' ? 'text-success' :
                          'text-accent'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm">{alert.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fee Collection Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      { class: "Class 6", collected: 85, total: 100 },
                      { class: "Class 7", collected: 92, total: 100 },
                      { class: "Class 8", collected: 78, total: 100 },
                      { class: "Class 9", collected: 88, total: 100 },
                      { class: "Class 10", collected: 95, total: 100 }
                    ].map((fee) => (
                      <div key={fee.class}>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{fee.class}</span>
                          <span className="font-semibold">{fee.collected}%</span>
                        </div>
                        <Progress value={fee.collected} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </ModuleWrapper>
  );
}