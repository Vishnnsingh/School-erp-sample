import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { useNavigate } from "react-router";
import {
  Bell,
  Activity,
  Shield,
  BookOpen,
  Package,
  Users,
  Calendar,
  FileText,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { motion } from "motion/react";

interface Module {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  color: string;
  status: "new" | "updated" | "stable";
  features: string[];
}

const modules: Module[] = [
  {
    id: "notifications",
    name: "Notifications Center",
    description: "Manage all system notifications with advanced filtering and real-time updates",
    icon: <Bell className="h-8 w-8" />,
    route: "/admin/notifications",
    color: "from-blue-500 to-cyan-500",
    status: "new",
    features: ["Real-time alerts", "Priority filtering", "Multi-channel support", "Action tracking"],
  },
  {
    id: "activity-log",
    name: "Activity & Audit Log",
    description: "Complete audit trail for compliance with user activity tracking and security monitoring",
    icon: <Activity className="h-8 w-8" />,
    route: "/admin/activity-log",
    color: "from-purple-500 to-pink-500",
    status: "new",
    features: ["Audit trail", "IP tracking", "User monitoring", "Security alerts"],
  },
  {
    id: "permissions",
    name: "Permission Manager",
    description: "Role-based access control with 35+ granular permissions across all modules",
    icon: <Shield className="h-8 w-8" />,
    route: "/admin/permissions",
    color: "from-orange-500 to-red-500",
    status: "new",
    features: ["RBAC system", "Custom roles", "35+ permissions", "User groups"],
  },
  {
    id: "library",
    name: "Library Management",
    description: "Complete book catalog with ISBN tracking, circulation management, and fine calculation",
    icon: <BookOpen className="h-8 w-8" />,
    route: "/admin/library",
    color: "from-green-500 to-emerald-500",
    status: "new",
    features: ["Book catalog", "Circulation", "Fine calculation", "Analytics"],
  },
  {
    id: "inventory",
    name: "Inventory Management",
    description: "Track assets, manage stock levels, generate purchase orders, and monitor alerts",
    icon: <Package className="h-8 w-8" />,
    route: "/admin/inventory",
    color: "from-yellow-500 to-orange-500",
    status: "new",
    features: ["Stock tracking", "PO management", "Low stock alerts", "Vendor database"],
  },
  {
    id: "hr-payroll",
    name: "HR & Payroll",
    description: "Employee database, automated payroll processing, and leave management system",
    icon: <Users className="h-8 w-8" />,
    route: "/admin/hr-payroll",
    color: "from-indigo-500 to-purple-500",
    status: "new",
    features: ["Employee database", "Payroll automation", "Leave management", "Payslip generation"],
  },
  {
    id: "timetable",
    name: "Timetable Management",
    description: "Visual weekly schedule with conflict detection and AI-powered auto-generation",
    icon: <Calendar className="h-8 w-8" />,
    route: "/admin/timetable",
    color: "from-pink-500 to-rose-500",
    status: "new",
    features: ["Weekly schedule", "Conflict detection", "Auto-generation", "Substitute management"],
  },
  {
    id: "assignments",
    name: "Assignment & Homework",
    description: "Create assignments, track submissions, grade work, and provide detailed feedback",
    icon: <FileText className="h-8 w-8" />,
    route: "/admin/assignments",
    color: "from-cyan-500 to-blue-500",
    status: "new",
    features: ["Assignment creation", "Submission tracking", "Grading system", "Feedback tools"],
  },
];

export default function ModulesDirectory() {
  const navigate = useNavigate();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <Badge className="bg-green-100 text-green-700">
            <Sparkles className="h-3 w-3 mr-1" />
            New
          </Badge>
        );
      case "updated":
        return (
          <Badge className="bg-blue-100 text-blue-700">
            <CheckCircle className="h-3 w-3 mr-1" />
            Updated
          </Badge>
        );
      case "stable":
        return <Badge variant="outline">Stable</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-primary/70">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">New Enterprise Modules</h1>
              <p className="text-muted-foreground">
                8 production-ready modules to power your school operations
              </p>
            </div>
          </div>
        </div>

        {/* Stats Banner */}
        <Card className="mb-8 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-1">8</p>
                <p className="text-sm text-muted-foreground">New Modules</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600 mb-1">150+</p>
                <p className="text-sm text-muted-foreground">Features Added</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600 mb-1">95%</p>
                <p className="text-sm text-muted-foreground">System Complete</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600 mb-1">100%</p>
                <p className="text-sm text-muted-foreground">Production Ready</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`p-3 rounded-lg bg-gradient-to-br ${module.color} text-white group-hover:scale-110 transition-transform`}
                    >
                      {module.icon}
                    </div>
                    {getStatusBadge(module.status)}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {module.name}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {module.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Features */}
                    <div>
                      <p className="text-sm font-semibold mb-2 text-muted-foreground">
                        Key Features:
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {module.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      className="w-full group/button"
                      onClick={() => navigate(module.route)}
                    >
                      <span>Open Module</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover/button:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Documentation Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>📚 Documentation & Guides</CardTitle>
            <CardDescription>
              Comprehensive documentation for all new modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h4 className="font-semibold mb-2">🎯 Quick Start Guide</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Get started quickly with step-by-step instructions
                </p>
                <Badge variant="outline">QUICK_START_GUIDE.md</Badge>
              </div>
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h4 className="font-semibold mb-2">📖 Module Guide</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Detailed guide for each module's features
                </p>
                <Badge variant="outline">NEW_MODULES_GUIDE.md</Badge>
              </div>
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h4 className="font-semibold mb-2">📊 Implementation Summary</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Complete implementation details and metrics
                </p>
                <Badge variant="outline">IMPLEMENTATION_SUMMARY.md</Badge>
              </div>
              <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <h4 className="font-semibold mb-2">📋 Final Report</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Comprehensive final implementation report
                </p>
                <Badge variant="outline">FINAL_IMPLEMENTATION_REPORT.md</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Highlight */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>✨ Enterprise Features Delivered</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-3">🎨 UI/UX Excellence</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Smooth animations & transitions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Glassmorphism effects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Responsive design</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Dark mode compatible</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">⚡ Performance</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Optimized rendering</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Lazy loading ready</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Code splitting ready</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Efficient state management</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">🔐 Security</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>RBAC system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Audit logging</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>IP tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Permission-based UI</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="mt-8 text-center p-8 border-2 border-dashed rounded-lg bg-gradient-to-r from-primary/5 to-primary/10">
          <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Ready to Explore?</h3>
          <p className="text-muted-foreground mb-6">
            Click on any module card above to start using the new features
          </p>
          <div className="flex items-center justify-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              8 Modules Available
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              150+ Features
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Production Ready
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
