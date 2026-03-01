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
  FileText,
  Image,
  Video,
  File,
  Search,
  Filter,
  Upload,
  Download,
  Plus,
  Edit,
  Trash2,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  Calendar,
  User,
  Tag,
  Folder,
  BarChart3,
  TrendingUp,
  Globe,
  Lock,
  Star,
  Copy,
  Share2,
  Archive,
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
  AreaChart,
  Area,
} from "recharts";

interface Content {
  id: number;
  title: string;
  type: "article" | "document" | "image" | "video" | "announcement" | "circular";
  category: "academic" | "administrative" | "events" | "news" | "resources" | "gallery";
  description: string;
  content?: string;
  url?: string;
  thumbnail?: string;
  author: string;
  status: "draft" | "published" | "archived" | "scheduled";
  visibility: "public" | "private" | "students" | "teachers" | "parents";
  tags: string[];
  createdDate: string;
  publishedDate?: string;
  scheduledDate?: string;
  views: number;
  downloads: number;
  fileSize?: string;
}

export default function ContentManager() {
  const [contentList, setContentList] = useState<Content[]>([
    {
      id: 1,
      title: "Annual Sports Day 2026 - Photo Gallery",
      type: "image",
      category: "gallery",
      description: "Complete photo collection from our Annual Sports Day celebration",
      url: "/gallery/sports-day-2026",
      thumbnail: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400",
      author: "Admin",
      status: "published",
      visibility: "public",
      tags: ["sports", "events", "2026"],
      createdDate: "2026-02-20",
      publishedDate: "2026-02-21",
      views: 1245,
      downloads: 89,
    },
    {
      id: 2,
      title: "Exam Schedule - Final Term 2025-26",
      type: "document",
      category: "academic",
      description: "Complete examination timetable for all classes",
      url: "/docs/exam-schedule-final-2026.pdf",
      author: "Dr. Sharma",
      status: "published",
      visibility: "students",
      tags: ["exams", "schedule", "academic"],
      createdDate: "2026-02-15",
      publishedDate: "2026-02-16",
      views: 3421,
      downloads: 892,
      fileSize: "2.3 MB",
    },
    {
      id: 3,
      title: "School Admission Process 2026-27",
      type: "video",
      category: "news",
      description: "Complete guide for new admissions and enrollment process",
      url: "https://www.youtube.com/watch?v=example",
      thumbnail: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400",
      author: "Admin",
      status: "published",
      visibility: "public",
      tags: ["admission", "enrollment", "new students"],
      createdDate: "2026-02-10",
      publishedDate: "2026-02-12",
      views: 2156,
      downloads: 0,
    },
    {
      id: 4,
      title: "Holiday Notice - Holi Festival",
      type: "announcement",
      category: "administrative",
      description: "School will remain closed for Holi celebrations from March 14-16, 2026",
      content: "Dear Parents and Students,\n\nWe wish to inform you that the school will remain closed for Holi festival from March 14 to March 16, 2026. Classes will resume on March 17, 2026.\n\nWishing you all a colorful and safe Holi!",
      author: "Principal",
      status: "scheduled",
      visibility: "public",
      tags: ["holiday", "announcement", "holi"],
      createdDate: "2026-02-25",
      scheduledDate: "2026-03-05",
      views: 0,
      downloads: 0,
    },
    {
      id: 5,
      title: "New Science Lab Equipment List",
      type: "document",
      category: "resources",
      description: "Updated list of new equipment added to science laboratories",
      url: "/docs/science-lab-equipment-2026.pdf",
      author: "Science Dept",
      status: "draft",
      visibility: "teachers",
      tags: ["science", "laboratory", "equipment"],
      createdDate: "2026-02-27",
      views: 45,
      downloads: 12,
      fileSize: "1.8 MB",
    },
    {
      id: 6,
      title: "Annual Function Highlights Video",
      type: "video",
      category: "events",
      description: "Complete highlights from our Annual Function celebration",
      url: "https://www.youtube.com/watch?v=example2",
      thumbnail: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
      author: "Media Team",
      status: "published",
      visibility: "public",
      tags: ["annual function", "events", "performance"],
      createdDate: "2026-02-18",
      publishedDate: "2026-02-19",
      views: 4567,
      downloads: 234,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  // Filter content
  const filteredContent = contentList.filter((content) => {
    const matchesSearch =
      content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      content.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === "all" || content.type === filterType;
    const matchesStatus = filterStatus === "all" || content.status === filterStatus;
    const matchesCategory = filterCategory === "all" || content.category === filterCategory;
    return matchesSearch && matchesType && matchesStatus && matchesCategory;
  });

  // Statistics
  const totalContent = contentList.length;
  const publishedContent = contentList.filter((c) => c.status === "published").length;
  const draftContent = contentList.filter((c) => c.status === "draft").length;
  const totalViews = contentList.reduce((sum, c) => sum + c.views, 0);

  // Chart data
  const contentByType = [
    { name: "Articles", value: contentList.filter((c) => c.type === "article").length, color: "#06B6D4" },
    { name: "Documents", value: contentList.filter((c) => c.type === "document").length, color: "#22C55E" },
    { name: "Images", value: contentList.filter((c) => c.type === "image").length, color: "#F59E0B" },
    { name: "Videos", value: contentList.filter((c) => c.type === "video").length, color: "#8B5CF6" },
    { name: "Announcements", value: contentList.filter((c) => c.type === "announcement").length, color: "#EF4444" },
  ];

  const monthlyEngagement = [
    { month: "Sep", views: 12450, downloads: 3200 },
    { month: "Oct", views: 15600, downloads: 4100 },
    { month: "Nov", views: 14200, downloads: 3800 },
    { month: "Dec", views: 18900, downloads: 5200 },
    { month: "Jan", views: 22100, downloads: 6400 },
    { month: "Feb", views: 19800, downloads: 5800 },
  ];

  const categoryDistribution = [
    { category: "Academic", count: contentList.filter((c) => c.category === "academic").length },
    { category: "Administrative", count: contentList.filter((c) => c.category === "administrative").length },
    { category: "Events", count: contentList.filter((c) => c.category === "events").length },
    { category: "News", count: contentList.filter((c) => c.category === "news").length },
    { category: "Resources", count: contentList.filter((c) => c.category === "resources").length },
    { category: "Gallery", count: contentList.filter((c) => c.category === "gallery").length },
  ];

  const handleViewContent = (content: Content) => {
    setSelectedContent(content);
    setShowViewDialog(true);
  };

  const handleEditContent = (content: Content) => {
    setSelectedContent(content);
    setShowEditDialog(true);
  };

  const handleDeleteContent = (id: number) => {
    if (confirm("Are you sure you want to delete this content?")) {
      setContentList(contentList.filter((c) => c.id !== id));
    }
  };

  const handleDuplicateContent = (content: Content) => {
    const newContent: Content = {
      ...content,
      id: Math.max(...contentList.map((c) => c.id)) + 1,
      title: `${content.title} (Copy)`,
      status: "draft",
      createdDate: new Date().toISOString().split("T")[0],
      views: 0,
      downloads: 0,
    };
    setContentList([...contentList, newContent]);
  };

  const handleArchiveContent = (id: number) => {
    setContentList(contentList.map((c) => (c.id === id ? { ...c, status: "archived" as const } : c)));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
      case "published":
        return "bg-success/10 text-success border-success/20";
      case "archived":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20";
      case "scheduled":
        return "bg-accent/10 text-accent border-accent/20";
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article":
        return <FileText className="h-5 w-5" />;
      case "document":
        return <File className="h-5 w-5" />;
      case "image":
        return <Image className="h-5 w-5" />;
      case "video":
        return <Video className="h-5 w-5" />;
      case "announcement":
        return <FileText className="h-5 w-5" />;
      default:
        return <File className="h-5 w-5" />;
    }
  };

  const getVisibilityIcon = (visibility: string) => {
    switch (visibility) {
      case "public":
        return <Globe className="h-4 w-4" />;
      case "private":
        return <Lock className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Content Manager</h1>
            <p className="text-muted-foreground">Manage all school content, documents, media, and announcements</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Bulk Upload
            </Button>
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Content
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-chart-1">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Content</p>
                <p className="text-3xl font-bold">{totalContent}</p>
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
                  {((publishedContent / totalContent) * 100).toFixed(0)}%
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Published</p>
                <p className="text-3xl font-bold">{publishedContent}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-gray-500">
                  <Edit className="h-6 w-6 text-white" />
                </div>
                <Badge className="bg-gray-500/10 text-gray-500 border-0">{draftContent} Drafts</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">In Progress</p>
                <p className="text-3xl font-bold">{draftContent}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-chart-4">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                <p className="text-3xl font-bold">{totalViews.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full lg:w-auto lg:inline-grid grid-cols-3 lg:grid-cols-5">
            <TabsTrigger value="all">All Content</TabsTrigger>
            <TabsTrigger value="published">Published</TabsTrigger>
            <TabsTrigger value="drafts">Drafts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="media">Media Library</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search content..."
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
                      <SelectItem value="article">Article</SelectItem>
                      <SelectItem value="document">Document</SelectItem>
                      <SelectItem value="image">Image</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="announcement">Announcement</SelectItem>
                      <SelectItem value="circular">Circular</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="administrative">Administrative</SelectItem>
                      <SelectItem value="events">Events</SelectItem>
                      <SelectItem value="news">News</SelectItem>
                      <SelectItem value="resources">Resources</SelectItem>
                      <SelectItem value="gallery">Gallery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredContent.length === 0 ? (
                <div className="col-span-full">
                  <Card>
                    <CardContent className="pt-12 pb-12 text-center">
                      <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No Content Found</h3>
                      <p className="text-muted-foreground mb-4">
                        {searchTerm || filterType !== "all" || filterStatus !== "all" || filterCategory !== "all"
                          ? "Try adjusting your filters or search terms"
                          : "Create your first content to get started"}
                      </p>
                      <Button onClick={() => setShowCreateDialog(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Create Content
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                filteredContent.map((content) => (
                  <Card key={content.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                    {content.thumbnail && (
                      <div className="h-40 overflow-hidden">
                        <img
                          src={content.thumbnail}
                          alt={content.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                              {getTypeIcon(content.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-sm line-clamp-1">{content.title}</h3>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2">{content.description}</p>

                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="capitalize text-xs">
                            {content.category}
                          </Badge>
                          <Badge className={`${getStatusColor(content.status)} text-xs`}>{content.status}</Badge>
                          <Badge variant="outline" className="text-xs">
                            {getVisibilityIcon(content.visibility)}
                            <span className="ml-1 capitalize">{content.visibility}</span>
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {content.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Download className="h-3 w-3" />
                            {content.downloads}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {content.publishedDate || content.createdDate}
                          </span>
                        </div>

                        {content.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {content.tags.slice(0, 3).map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                <Tag className="h-3 w-3 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewContent(content)}>
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleEditContent(content)}>
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Select
                            value={content.status}
                            onValueChange={(value) => {
                              setContentList(
                                contentList.map((c) =>
                                  c.id === content.id ? { ...c, status: value as Content["status"] } : c
                                )
                              );
                            }}
                          >
                            <SelectTrigger className="h-8 w-24">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="draft">Draft</SelectItem>
                              <SelectItem value="published">Published</SelectItem>
                              <SelectItem value="archived">Archived</SelectItem>
                              <SelectItem value="scheduled">Scheduled</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1"
                            onClick={() => handleDuplicateContent(content)}
                          >
                            <Copy className="h-3 w-3 mr-1" />
                            Duplicate
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1">
                            <Share2 className="h-3 w-3 mr-1" />
                            Share
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDeleteContent(content.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="published" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contentList
                .filter((c) => c.status === "published")
                .map((content) => (
                  <Card key={content.id} className="hover:shadow-lg transition-shadow">
                    {content.thumbnail && (
                      <div className="h-40 overflow-hidden">
                        <img src={content.thumbnail} alt={content.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <CardContent className="pt-4">
                      <h3 className="font-semibold mb-2">{content.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{content.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Eye className="h-4 w-4" />
                          {content.views} views
                        </span>
                        <Badge className="bg-success/10 text-success border-success/20">Live</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="drafts" className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {contentList
                .filter((c) => c.status === "draft")
                .map((content) => (
                  <Card key={content.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2">{content.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{content.description}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="capitalize">{content.type}</Badge>
                            <Badge className="bg-gray-500/10 text-gray-500">Draft</Badge>
                            <span className="text-sm text-muted-foreground">Created: {content.createdDate}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => handleEditContent(content)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Continue Editing
                          </Button>
                          <Button
                            onClick={() => {
                              setContentList(
                                contentList.map((c) =>
                                  c.id === content.id
                                    ? {
                                        ...c,
                                        status: "published" as const,
                                        publishedDate: new Date().toISOString().split("T")[0],
                                      }
                                    : c
                                )
                              );
                            }}
                          >
                            Publish Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Content by Type */}
              <Card>
                <CardHeader>
                  <CardTitle>Content by Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={contentByType}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        label
                      >
                        {contentByType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#06B6D4" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Monthly Engagement */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Monthly Engagement Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={monthlyEngagement}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="views"
                        stackId="1"
                        stroke="#06B6D4"
                        fill="#06B6D4"
                        name="Views"
                      />
                      <Area
                        type="monotone"
                        dataKey="downloads"
                        stackId="1"
                        stroke="#22C55E"
                        fill="#22C55E"
                        name="Downloads"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="media" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Media Library</CardTitle>
                  <Button>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Media
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {contentList
                    .filter((c) => c.type === "image" || c.type === "video")
                    .map((media) => (
                      <div key={media.id} className="group relative aspect-square rounded-lg overflow-hidden">
                        {media.thumbnail && (
                          <>
                            <img src={media.thumbnail} alt={media.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Button size="sm" variant="secondary" onClick={() => handleViewContent(media)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="secondary">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Dialog */}
        <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedContent?.title}</DialogTitle>
              <DialogDescription>{selectedContent?.description}</DialogDescription>
            </DialogHeader>
            {selectedContent && (
              <div className="space-y-4">
                {selectedContent.thumbnail && (
                  <img
                    src={selectedContent.thumbnail}
                    alt={selectedContent.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                )}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="font-semibold">Type</Label>
                    <p className="capitalize">{selectedContent.type}</p>
                  </div>
                  <div>
                    <Label className="font-semibold">Category</Label>
                    <p className="capitalize">{selectedContent.category}</p>
                  </div>
                  <div>
                    <Label className="font-semibold">Status</Label>
                    <Badge className={getStatusColor(selectedContent.status)}>{selectedContent.status}</Badge>
                  </div>
                  <div>
                    <Label className="font-semibold">Visibility</Label>
                    <p className="capitalize">{selectedContent.visibility}</p>
                  </div>
                  <div>
                    <Label className="font-semibold">Author</Label>
                    <p>{selectedContent.author}</p>
                  </div>
                  <div>
                    <Label className="font-semibold">Created</Label>
                    <p>{selectedContent.createdDate}</p>
                  </div>
                  <div>
                    <Label className="font-semibold">Views</Label>
                    <p>{selectedContent.views.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="font-semibold">Downloads</Label>
                    <p>{selectedContent.downloads.toLocaleString()}</p>
                  </div>
                </div>
                {selectedContent.content && (
                  <div>
                    <Label className="font-semibold">Content</Label>
                    <p className="mt-2 text-sm whitespace-pre-wrap">{selectedContent.content}</p>
                  </div>
                )}
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowViewDialog(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowViewDialog(false);
                if (selectedContent) handleEditContent(selectedContent);
              }}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Content
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Create Dialog */}
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Content</DialogTitle>
              <DialogDescription>Add new content to your school website</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input placeholder="Enter content title" />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="article">Article</SelectItem>
                      <SelectItem value="document">Document</SelectItem>
                      <SelectItem value="image">Image</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="announcement">Announcement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="administrative">Administrative</SelectItem>
                      <SelectItem value="events">Events</SelectItem>
                      <SelectItem value="news">News</SelectItem>
                      <SelectItem value="resources">Resources</SelectItem>
                      <SelectItem value="gallery">Gallery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Visibility</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="students">Students Only</SelectItem>
                      <SelectItem value="teachers">Teachers Only</SelectItem>
                      <SelectItem value="parents">Parents Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Enter content description" rows={3} />
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <Textarea placeholder="Enter main content" rows={6} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button variant="outline">Save as Draft</Button>
              <Button>Publish Now</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
