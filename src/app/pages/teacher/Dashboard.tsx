import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Users, BookOpen, CheckCircle, Clock, TrendingUp, FileText, Brain, Award, Home, LogOut } from "lucide-react";
import { Progress } from "../../components/ui/progress";
import { Link, useNavigate } from "react-router";
import { useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { setUserRole, logout } = useAuth();
  const { isLoading, error, hasPermission } = useModuleStates();

  // Auto-login as teacher when visiting teacher dashboard
  useEffect(() => {
    setUserRole('teacher');
  }, [setUserRole]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const stats = [
    { title: "My Classes", value: "5", icon: BookOpen, color: "bg-chart-1" },
    { title: "Total Students", value: "245", icon: Users, color: "bg-chart-2" },
    { title: "Avg. Attendance", value: "92%", icon: CheckCircle, color: "bg-chart-3" },
    { title: "Pending Tasks", value: "8", icon: Clock, color: "bg-chart-4" }
  ];

  const classes = [
    { name: "Class 10A - Mathematics", students: 45, attendance: 92, homework: 85 },
    { name: "Class 10B - Mathematics", students: 48, attendance: 88, homework: 78 },
    { name: "Class 9A - Mathematics", students: 50, attendance: 95, homework: 90 },
    { name: "Class 9B - Mathematics", students: 52, attendance: 90, homework: 82 },
    { name: "Class 8A - Mathematics", students: 50, attendance: 93, homework: 88 }
  ];

  const quickLinks = [
    { name: "Child Track", href: "/teacher/child-track", icon: Brain, color: "bg-purple-500" },
    { name: "Results Management", href: "/teacher/results", icon: Award, color: "bg-blue-500" },
  ];

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-primary text-primary-foreground py-6">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
                <p className="text-primary-foreground/80 mt-1">Welcome, Mrs. Priya Sharma</p>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/">
                  <Button variant="secondary" size="sm" className="gap-2">
                    <Home className="h-4 w-4" />
                    <span className="hidden sm:inline">Back to Home</span>
                  </Button>
                </Link>
                <Button variant="secondary">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="secondary" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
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
              <Card key={stat.title}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* My Classes */}
          <Card>
            <CardHeader>
              <CardTitle>My Classes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {classes.map((cls) => (
                  <div key={cls.name} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">{cls.name}</h3>
                      <Badge>{cls.students} Students</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Attendance</span>
                          <span className="font-semibold">{cls.attendance}%</span>
                        </div>
                        <Progress value={cls.attendance} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Homework</span>
                          <span className="font-semibold">{cls.homework}%</span>
                        </div>
                        <Progress value={cls.homework} className="h-2" />
                      </div>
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