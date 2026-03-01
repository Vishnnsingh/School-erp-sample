import { useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Textarea } from "../../components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  MessageSquare,
  Star,
  TrendingUp,
  ThumbsUp,
  ThumbsDown,
  Search,
  Filter,
  Download,
  Send,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Users,
  Building2,
  GraduationCap,
  BookOpen,
  Eye,
  Trash2,
  Reply,
} from "lucide-react";
import { Progress } from "../../components/ui/progress";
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
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

interface Feedback {
  id: number;
  name: string;
  email: string;
  phone: string;
  type: "parent" | "student" | "teacher" | "staff";
  category: "academics" | "infrastructure" | "transport" | "food" | "staff" | "facilities" | "other";
  subject: string;
  message: string;
  rating: number;
  status: "pending" | "reviewed" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  date: string;
  response?: string;
  responseDate?: string;
  resolvedBy?: string;
}

export default function Feedback() {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh.kumar@example.com",
      phone: "+91-9876543210",
      type: "parent",
      category: "academics",
      subject: "Need More Focus on Mathematics",
      message: "My child is struggling with mathematics. I request additional coaching sessions for weak students.",
      rating: 4,
      status: "resolved",
      priority: "medium",
      date: "2026-02-25",
      response: "Thank you for your feedback. We have arranged additional coaching sessions on Saturdays from 10 AM to 12 PM.",
      responseDate: "2026-02-26",
      resolvedBy: "Dr. Sharma",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya.s@example.com",
      phone: "+91-9876543211",
      type: "student",
      category: "infrastructure",
      subject: "Library Books Need Update",
      message: "Our school library has very old books. Please update with latest editions and more reference materials.",
      rating: 3,
      status: "reviewed",
      priority: "low",
      date: "2026-02-24",
    },
    {
      id: 3,
      name: "Amit Patel",
      email: "amit.patel@example.com",
      phone: "+91-9876543212",
      type: "teacher",
      category: "facilities",
      subject: "Smart Board Not Working",
      message: "The smart board in classroom 5A has been malfunctioning for the past week. This is affecting teaching quality.",
      rating: 2,
      status: "pending",
      priority: "urgent",
      date: "2026-02-27",
    },
    {
      id: 4,
      name: "Sunita Verma",
      email: "sunita.v@example.com",
      phone: "+91-9876543213",
      type: "parent",
      category: "transport",
      subject: "Bus Always Late",
      message: "Bus route no. 7 is consistently 15-20 minutes late. This is causing problems for working parents.",
      rating: 2,
      status: "reviewed",
      priority: "high",
      date: "2026-02-26",
    },
    {
      id: 5,
      name: "Vikram Singh",
      email: "vikram.s@example.com",
      phone: "+91-9876543214",
      type: "parent",
      category: "food",
      subject: "Excellent Canteen Service",
      message: "I want to appreciate the improved quality and hygiene of canteen food. My child loves the meals.",
      rating: 5,
      status: "resolved",
      priority: "low",
      date: "2026-02-23",
      response: "Thank you for your kind words! We'll continue to maintain high standards.",
      responseDate: "2026-02-24",
      resolvedBy: "Admin",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showResponseDialog, setShowResponseDialog] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");

  // Filter feedback
  const filteredFeedback = feedbackList.filter((feedback) => {
    const matchesSearch =
      feedback.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feedback.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feedback.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || feedback.type === filterType;
    const matchesStatus = filterStatus === "all" || feedback.status === filterStatus;
    const matchesCategory = filterCategory === "all" || feedback.category === filterCategory;
    return matchesSearch && matchesType && matchesStatus && matchesCategory;
  });

  // Statistics
  const totalFeedback = feedbackList.length;
  const pendingFeedback = feedbackList.filter((f) => f.status === "pending").length;
  const resolvedFeedback = feedbackList.filter((f) => f.status === "resolved").length;
  const averageRating = (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(1);

  // Chart data
  const feedbackByType = [
    { name: "Parent", value: feedbackList.filter((f) => f.type === "parent").length, color: "#06B6D4" },
    { name: "Student", value: feedbackList.filter((f) => f.type === "student").length, color: "#22C55E" },
    { name: "Teacher", value: feedbackList.filter((f) => f.type === "teacher").length, color: "#F59E0B" },
    { name: "Staff", value: feedbackList.filter((f) => f.type === "staff").length, color: "#8B5CF6" },
  ];

  const feedbackByCategory = [
    { category: "Academics", count: feedbackList.filter((f) => f.category === "academics").length },
    { category: "Infrastructure", count: feedbackList.filter((f) => f.category === "infrastructure").length },
    { category: "Transport", count: feedbackList.filter((f) => f.category === "transport").length },
    { category: "Food", count: feedbackList.filter((f) => f.category === "food").length },
    { category: "Staff", count: feedbackList.filter((f) => f.category === "staff").length },
    { category: "Facilities", count: feedbackList.filter((f) => f.category === "facilities").length },
  ];

  const monthlyTrend = [
    { month: "Sep", total: 45, positive: 35, negative: 10 },
    { month: "Oct", total: 52, positive: 40, negative: 12 },
    { month: "Nov", total: 48, positive: 38, negative: 10 },
    { month: "Dec", total: 55, positive: 42, negative: 13 },
    { month: "Jan", total: 60, positive: 48, negative: 12 },
    { month: "Feb", total: 58, positive: 45, negative: 13 },
  ];

  const satisfactionRadar = [
    { subject: "Teaching Quality", A: 85, fullMark: 100 },
    { subject: "Infrastructure", A: 75, fullMark: 100 },
    { subject: "Communication", A: 90, fullMark: 100 },
    { subject: "Support Services", A: 70, fullMark: 100 },
    { subject: "Facilities", A: 80, fullMark: 100 },
  ];

  const handleViewFeedback = (feedback: Feedback) => {
    setSelectedFeedback(feedback);
    setShowViewDialog(true);
  };

  const handleRespondFeedback = (feedback: Feedback) => {
    setSelectedFeedback(feedback);
    setResponseMessage("");
    setShowResponseDialog(true);
  };

  const handleSubmitResponse = () => {
    if (selectedFeedback && responseMessage.trim()) {
      setFeedbackList(
        feedbackList.map((f) =>
          f.id === selectedFeedback.id
            ? {
                ...f,
                response: responseMessage,
                responseDate: new Date().toISOString().split("T")[0],
                status: "resolved",
                resolvedBy: "Admin",
              }
            : f
        )
      );
      setShowResponseDialog(false);
      setResponseMessage("");
    }
  };

  const handleUpdateStatus = (id: number, status: Feedback["status"]) => {
    setFeedbackList(feedbackList.map((f) => (f.id === id ? { ...f, status } : f)));
  };

  const handleDeleteFeedback = (id: number) => {
    if (confirm("Are you sure you want to delete this feedback?")) {
      setFeedbackList(feedbackList.filter((f) => f.id !== id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-warning/10 text-warning border-warning/20";
      case "reviewed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "resolved":
        return "bg-success/10 text-success border-success/20";
      case "closed":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "high":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "medium":
        return "bg-warning/10 text-warning border-warning/20";
      case "low":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? "fill-warning text-warning" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Feedback Management</h1>
            <p className="text-muted-foreground">Manage and respond to feedback from parents, students, and staff</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-chart-1">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Feedback</p>
                <p className="text-3xl font-bold">{totalFeedback}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-warning">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <Badge className="bg-warning/10 text-warning border-0">
                  {pendingFeedback} Pending
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Review</p>
                <p className="text-3xl font-bold">{pendingFeedback}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-success">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <Badge className="bg-success/10 text-success border-0">
                  {((resolvedFeedback / totalFeedback) * 100).toFixed(0)}%
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Resolved</p>
                <p className="text-3xl font-bold">{resolvedFeedback}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-chart-4">
                  <Star className="h-6 w-6 text-white fill-white" />
                </div>
                {renderStars(parseFloat(averageRating))}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Rating</p>
                <p className="text-3xl font-bold">{averageRating}/5</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full lg:w-auto lg:inline-grid grid-cols-3 lg:grid-cols-5">
            <TabsTrigger value="all">All Feedback</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="resolved">Resolved</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search feedback..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                      <SelectItem value="staff">Staff</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="reviewed">Reviewed</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="academics">Academics</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="transport">Transport</SelectItem>
                      <SelectItem value="food">Food</SelectItem>
                      <SelectItem value="staff">Staff</SelectItem>
                      <SelectItem value="facilities">Facilities</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Feedback List */}
            <div className="space-y-4">
              {filteredFeedback.length === 0 ? (
                <Card>
                  <CardContent className="pt-12 pb-12 text-center">
                    <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Feedback Found</h3>
                    <p className="text-muted-foreground">
                      {searchTerm || filterType !== "all" || filterStatus !== "all" || filterCategory !== "all"
                        ? "Try adjusting your filters or search terms"
                        : "No feedback submissions yet"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredFeedback.map((feedback) => (
                  <Card key={feedback.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold mb-1">{feedback.subject}</h3>
                              <div className="flex flex-wrap gap-2 mb-2">
                                <Badge variant="outline" className="capitalize">
                                  {feedback.type === "parent" && <Users className="h-3 w-3 mr-1" />}
                                  {feedback.type === "student" && <GraduationCap className="h-3 w-3 mr-1" />}
                                  {feedback.type === "teacher" && <BookOpen className="h-3 w-3 mr-1" />}
                                  {feedback.type === "staff" && <Building2 className="h-3 w-3 mr-1" />}
                                  {feedback.type}
                                </Badge>
                                <Badge variant="outline" className="capitalize">
                                  {feedback.category}
                                </Badge>
                                <Badge className={getStatusColor(feedback.status)}>{feedback.status}</Badge>
                                <Badge className={getPriorityColor(feedback.priority)}>{feedback.priority}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                <strong>{feedback.name}</strong> • {feedback.email} • {feedback.phone}
                              </p>
                              <p className="text-sm mb-2">{feedback.message}</p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  {renderStars(feedback.rating)}
                                </span>
                                <span>{feedback.date}</span>
                              </div>
                              {feedback.response && (
                                <div className="mt-3 p-3 bg-success/5 border border-success/20 rounded-lg">
                                  <p className="text-sm font-semibold text-success mb-1">
                                    Response by {feedback.resolvedBy} on {feedback.responseDate}:
                                  </p>
                                  <p className="text-sm">{feedback.response}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex lg:flex-col gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewFeedback(feedback)}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          {feedback.status !== "resolved" && (
                            <Button
                              size="sm"
                              onClick={() => handleRespondFeedback(feedback)}
                            >
                              <Reply className="h-4 w-4 mr-2" />
                              Respond
                            </Button>
                          )}
                          <Select
                            value={feedback.status}
                            onValueChange={(value) =>
                              handleUpdateStatus(feedback.id, value as Feedback["status"])
                            }
                          >
                            <SelectTrigger className="w-full lg:w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="reviewed">Reviewed</SelectItem>
                              <SelectItem value="resolved">Resolved</SelectItem>
                              <SelectItem value="closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteFeedback(feedback.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            {feedbackList
              .filter((f) => f.status === "pending")
              .map((feedback) => (
                <Card key={feedback.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1 space-y-3">
                        <h3 className="text-lg font-semibold">{feedback.subject}</h3>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="capitalize">{feedback.type}</Badge>
                          <Badge variant="outline" className="capitalize">{feedback.category}</Badge>
                          <Badge className={getPriorityColor(feedback.priority)}>{feedback.priority}</Badge>
                        </div>
                        <p className="text-sm">{feedback.message}</p>
                        <div className="flex items-center gap-2">
                          {renderStars(feedback.rating)}
                          <span className="text-sm text-muted-foreground">• {feedback.date}</span>
                        </div>
                      </div>
                      <Button onClick={() => handleRespondFeedback(feedback)}>
                        <Reply className="h-4 w-4 mr-2" />
                        Respond Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="resolved" className="space-y-4">
            {feedbackList
              .filter((f) => f.status === "resolved")
              .map((feedback) => (
                <Card key={feedback.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{feedback.subject}</h3>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <Badge variant="outline" className="capitalize">{feedback.type}</Badge>
                            <Badge variant="outline" className="capitalize">{feedback.category}</Badge>
                            <Badge className="bg-success/10 text-success border-success/20">Resolved</Badge>
                          </div>
                          <p className="text-sm mb-2">{feedback.message}</p>
                          {feedback.response && (
                            <div className="mt-3 p-3 bg-success/5 border border-success/20 rounded-lg">
                              <p className="text-sm font-semibold text-success mb-1">
                                Response by {feedback.resolvedBy} on {feedback.responseDate}:
                              </p>
                              <p className="text-sm">{feedback.response}</p>
                            </div>
                          )}
                        </div>
                        <CheckCircle className="h-6 w-6 text-success" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Feedback by Type */}
              <Card>
                <CardHeader>
                  <CardTitle>Feedback by User Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={feedbackByType}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        label
                      >
                        {feedbackByType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Feedback by Category */}
              <Card>
                <CardHeader>
                  <CardTitle>Feedback by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={feedbackByCategory}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#06B6D4" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Trend */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Monthly Feedback Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="total" stroke="#06B6D4" strokeWidth={2} name="Total" />
                      <Line type="monotone" dataKey="positive" stroke="#22C55E" strokeWidth={2} name="Positive" />
                      <Line type="monotone" dataKey="negative" stroke="#EF4444" strokeWidth={2} name="Negative" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Satisfaction Radar */}
              <Card>
                <CardHeader>
                  <CardTitle>Satisfaction Index</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={satisfactionRadar}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Score" dataKey="A" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Key Insights */}
              <Card>
                <CardHeader>
                  <CardTitle>Key Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <ThumbsUp className="h-5 w-5 text-success mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-success mb-1">Positive Trend</h4>
                        <p className="text-sm">
                          82% of feedback in February has been positive, showing a 12% improvement from last month.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-warning mb-1">Needs Attention</h4>
                        <p className="text-sm">
                          Transport services have received the most complaints (18%). Recommend immediate action.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <BarChart3 className="h-5 w-5 text-accent mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-accent mb-1">Response Time</h4>
                        <p className="text-sm">
                          Average response time is 1.8 days, which is excellent. Keep maintaining this standard.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-chart-4/5 border border-chart-4/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Star className="h-5 w-5 text-chart-4 mt-0.5 fill-chart-4" />
                      <div>
                        <h4 className="font-semibold text-chart-4 mb-1">High Satisfaction</h4>
                        <p className="text-sm">
                          Parents rated canteen services 4.5/5 on average, showing excellent food quality and hygiene.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* View Feedback Dialog */}
        <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Feedback Details</DialogTitle>
              <DialogDescription>Complete feedback information</DialogDescription>
            </DialogHeader>
            {selectedFeedback && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold">Name</Label>
                    <p className="text-sm mt-1">{selectedFeedback.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Email</Label>
                    <p className="text-sm mt-1">{selectedFeedback.email}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Phone</Label>
                    <p className="text-sm mt-1">{selectedFeedback.phone}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Type</Label>
                    <p className="text-sm mt-1 capitalize">{selectedFeedback.type}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Category</Label>
                    <p className="text-sm mt-1 capitalize">{selectedFeedback.category}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Priority</Label>
                    <Badge className={getPriorityColor(selectedFeedback.priority)}>
                      {selectedFeedback.priority}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Status</Label>
                    <Badge className={getStatusColor(selectedFeedback.status)}>
                      {selectedFeedback.status}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-semibold">Rating</Label>
                    <div className="mt-1">{renderStars(selectedFeedback.rating)}</div>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-semibold">Subject</Label>
                  <p className="text-sm mt-1">{selectedFeedback.subject}</p>
                </div>
                <div>
                  <Label className="text-sm font-semibold">Message</Label>
                  <p className="text-sm mt-1">{selectedFeedback.message}</p>
                </div>
                {selectedFeedback.response && (
                  <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
                    <Label className="text-sm font-semibold text-success">Response</Label>
                    <p className="text-sm mt-1">{selectedFeedback.response}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      By {selectedFeedback.resolvedBy} on {selectedFeedback.responseDate}
                    </p>
                  </div>
                )}
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowViewDialog(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Response Dialog */}
        <Dialog open={showResponseDialog} onOpenChange={setShowResponseDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Respond to Feedback</DialogTitle>
              <DialogDescription>
                Provide a response to {selectedFeedback?.name}'s feedback
              </DialogDescription>
            </DialogHeader>
            {selectedFeedback && (
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="font-semibold mb-1">{selectedFeedback.subject}</p>
                  <p className="text-sm text-muted-foreground">{selectedFeedback.message}</p>
                </div>
                <div className="space-y-2">
                  <Label>Your Response</Label>
                  <Textarea
                    placeholder="Type your response here..."
                    value={responseMessage}
                    onChange={(e) => setResponseMessage(e.target.value)}
                    rows={6}
                    className="resize-none"
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowResponseDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitResponse} disabled={!responseMessage.trim()}>
                <Send className="h-4 w-4 mr-2" />
                Send Response
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
