import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Award, BookOpen, TrendingUp, Calendar, Star, Upload, Brain, FileText, Home, LogOut } from "lucide-react";
import { Progress } from "../../components/ui/progress";
import { Link, useNavigate } from "react-router";
import { useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { setUserRole, logout } = useAuth();
  const { isLoading, error, hasPermission } = useModuleStates();

  // Auto-login as student when visiting student dashboard
  useEffect(() => {
    setUserRole('student');
  }, [setUserRole]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const stats = [
    { title: "Class Rank", value: "5", suffix: "/50", icon: Award, color: "bg-chart-1" },
    { title: "Attendance", value: "94", suffix: "%", icon: Calendar, color: "bg-chart-2" },
    { title: "Avg. Score", value: "88", suffix: "%", icon: TrendingUp, color: "bg-chart-3" },
    { title: "Homework", value: "92", suffix: "%", icon: BookOpen, color: "bg-chart-4" }
  ];

  const subjects = [
    { name: "Mathematics", score: 92, rank: 3, teacher: "Mrs. Sharma" },
    { name: "Science", score: 88, rank: 5, teacher: "Mr. Kumar" },
    { name: "English", score: 85, rank: 8, teacher: "Ms. Patel" },
    { name: "Social Studies", score: 90, rank: 4, teacher: "Mr. Singh" },
    { name: "Hindi", score: 87, rank: 6, teacher: "Mrs. Verma" }
  ];

  const homework = [
    { subject: "Mathematics", topic: "Quadratic Equations", dueDate: "Mar 2, 2026", status: "pending" },
    { subject: "Science", topic: "Chemical Reactions", dueDate: "Mar 1, 2026", status: "submitted" },
    { subject: "English", topic: "Essay Writing", dueDate: "Mar 3, 2026", status: "pending" }
  ];

  const badges = [
    { name: "Perfect Attendance", icon: "🏆", earned: true },
    { name: "Top Performer", icon: "⭐", earned: true },
    { name: "Quick Learner", icon: "🚀", earned: true },
    { name: "Team Player", icon: "🤝", earned: false },
    { name: "Class Monitor", icon: "👨‍🎓", earned: false }
  ];

  const quickLinks = [
    { name: "Child Track", href: "/student/child-track", icon: Brain, color: "bg-purple-500" },
    { name: "Report Card", href: "/student/report-card", icon: FileText, color: "bg-blue-500" },
    { name: "Home", href: "/student/home", icon: Home, color: "bg-green-500" },
  ];

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-gradient-to-r from-accent to-accent/80 text-white py-8">
          <div className="container mx-auto px-4">
            {/* Back to Home Button - Top Right */}
            <div className="flex justify-end mb-4 gap-2">
              <Link to="/">
                <Button variant="secondary" size="sm" className="gap-2">
                  <Home className="h-4 w-4" />
                  <span className="hidden sm:inline">Back to Home</span>
                </Button>
              </Link>
              <Button variant="secondary" size="sm" className="gap-2" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Student Dashboard</h1>
                <p className="text-white/80 mt-1">Welcome back, Aarav Sharma!</p>
                <div className="flex items-center mt-2 space-x-4">
                  <Badge className="bg-white/20 text-white border-0">Class 10A</Badge>
                  <Badge className="bg-white/20 text-white border-0">Roll No: 15</Badge>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold">88.5%</div>
                <div className="text-white/80 text-sm">Overall Performance</div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {quickLinks.map((link) => (
              <Link key={link.name} to={link.href}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className={`p-4 rounded-lg ${link.color}`}>
                        <link.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{link.name}</h3>
                        <p className="text-sm text-muted-foreground">Access {link.name.toLowerCase()}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">
                      {stat.value}
                      <span className="text-lg text-muted-foreground ml-1">{stat.suffix}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Subject Performance */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Subject Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subjects.map((subject) => (
                    <div key={subject.name} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground">{subject.teacher}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-accent">{subject.score}%</div>
                          <Badge variant="outline" className="mt-1">Rank #{subject.rank}</Badge>
                        </div>
                      </div>
                      <Progress value={subject.score} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Gamified Badges */}
            <Card>
              <CardHeader>
                <CardTitle>My Badges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {badges.map((badge) => (
                    <div 
                      key={badge.name} 
                      className={`p-4 rounded-lg text-center border-2 transition-all ${
                        badge.earned 
                          ? 'border-accent bg-accent/5' 
                          : 'border-dashed border-muted-foreground/20 opacity-50'
                      }`}
                    >
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <p className="text-xs font-medium">{badge.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Homework Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Pending Homework</CardTitle>
                <Button size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Homework
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {homework.map((hw, index) => (
                  <div 
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      hw.status === 'submitted' ? 'bg-success/5 border-success/20' : 'bg-card'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${
                        hw.status === 'submitted' ? 'bg-success/10' : 'bg-warning/10'
                      }`}>
                        <BookOpen className={`h-5 w-5 ${
                          hw.status === 'submitted' ? 'text-success' : 'text-warning'
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-semibold">{hw.subject}</h3>
                        <p className="text-sm text-muted-foreground">{hw.topic}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={hw.status === 'submitted' ? 'default' : 'secondary'}>
                        {hw.status === 'submitted' ? 'Submitted' : 'Pending'}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">Due: {hw.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </ModuleWrapper>
  );
}