import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";
import { Textarea } from "../../components/ui/textarea";
import {
  Plus,
  Download,
  Search,
  Filter,
  List,
  Grid3x3,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  BookOpen,
  GraduationCap,
  Users,
  Star,
  Award,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Teachers() {
  const { isLoading, error, hasPermission } = useModuleStates();

  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [addTeacherOpen, setAddTeacherOpen] = useState(false);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [subjectAssignOpen, setSubjectAssignOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [teacherFormData, setTeacherFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    qualification: "",
    experience: "",
    specialization: "",
    joiningDate: "",
    employeeId: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [filters, setFilters] = useState({
    subject: "",
    status: "",
    experience: ""
  });

  const teachers = [
    {
      id: 1,
      name: "Dr. Neha Sharma",
      email: "neha.sharma@sch.edu",
      phone: "+91 98765 11111",
      employeeId: "TCH001",
      qualification: "Ph.D. in Mathematics",
      specialization: "Mathematics",
      experience: 12,
      subjects: ["Mathematics", "Statistics"],
      classes: ["10th A", "10th B", "11th A"],
      rating: 4.8,
      joiningDate: "2015-06-01",
      status: "Active",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop"
    },
    {
      id: 2,
      name: "Mr. Vikram Singh",
      email: "vikram.singh@sch.edu",
      phone: "+91 98765 22222",
      employeeId: "TCH002",
      qualification: "M.Sc. Physics",
      specialization: "Physics",
      experience: 8,
      subjects: ["Physics"],
      classes: ["11th A", "12th A", "12th B"],
      rating: 4.6,
      joiningDate: "2018-04-15",
      status: "Active",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
    },
    {
      id: 3,
      name: "Mrs. Anjali Verma",
      email: "anjali.verma@sch.edu",
      phone: "+91 98765 33333",
      employeeId: "TCH003",
      qualification: "M.A. English",
      specialization: "English",
      experience: 10,
      subjects: ["English Literature", "Grammar"],
      classes: ["9th A", "10th A", "11th A"],
      rating: 4.9,
      joiningDate: "2016-07-20",
      status: "Active",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    },
    {
      id: 4,
      name: "Dr. Rajesh Kumar",
      email: "rajesh.kumar@sch.edu",
      phone: "+91 98765 44444",
      employeeId: "TCH004",
      qualification: "Ph.D. Chemistry",
      specialization: "Chemistry",
      experience: 15,
      subjects: ["Chemistry", "Organic Chemistry"],
      classes: ["11th A", "12th A"],
      rating: 4.7,
      joiningDate: "2012-05-10",
      status: "Active",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
    },
    {
      id: 5,
      name: "Ms. Priya Desai",
      email: "priya.desai@sch.edu",
      phone: "+91 98765 55555",
      employeeId: "TCH005",
      qualification: "M.C.A.",
      specialization: "Computer Science",
      experience: 6,
      subjects: ["Computer Science", "Programming"],
      classes: ["10th A", "11th A", "12th A"],
      rating: 4.5,
      joiningDate: "2020-08-01",
      status: "Active",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    }
  ];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.employeeId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSubject = !filters.subject || teacher.subjects.some(s => s.includes(filters.subject));
    const matchesStatus = !filters.status || teacher.status === filters.status;

    return matchesSearch && matchesSubject && matchesStatus;
  });

  const performanceData = [
    { teacher: "Dr. Neha", rating: 4.8, classAvg: 85 },
    { teacher: "Mr. Vikram", rating: 4.6, classAvg: 82 },
    { teacher: "Mrs. Anjali", rating: 4.9, classAvg: 88 },
    { teacher: "Dr. Rajesh", rating: 4.7, classAvg: 84 },
    { teacher: "Ms. Priya", rating: 4.5, classAvg: 80 }
  ];

  const handleAddTeacher = () => {
    toast.success("Teacher added successfully!");
    setAddTeacherOpen(false);
    setCurrentStep(1);
  };

  const handleDeleteTeacher = () => {
    toast.success("Teacher deleted successfully!");
    setDeleteConfirmOpen(false);
    setSelectedTeacher(null);
  };

  const handleAssignSubject = () => {
    toast.success("Subject assigned successfully!");
    setSubjectAssignOpen(false);
  };

  const totalSteps = 3;
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Teacher Management</h1>
              <p className="text-muted-foreground">Manage teaching staff</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setAddTeacherOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Teacher
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Teachers</p>
                    <p className="text-2xl font-bold">48</p>
                  </div>
                  <GraduationCap className="h-8 w-8 text-chart-1" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active</p>
                    <p className="text-2xl font-bold">45</p>
                  </div>
                  <Users className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
                    <p className="text-2xl font-bold">4.7</p>
                  </div>
                  <Star className="h-8 w-8 text-warning" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Experience</p>
                    <p className="text-2xl font-bold">10 yrs</p>
                  </div>
                  <Award className="h-8 w-8 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters & Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or employee ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" onClick={() => setFilterOpen(!filterOpen)}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {filterOpen && (
                <div className="mt-4 p-4 border rounded-lg bg-muted/50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>Subject</Label>
                      <Select value={filters.subject} onValueChange={(value) => setFilters({...filters, subject: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Subjects" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Subjects</SelectItem>
                          <SelectItem value="Mathematics">Mathematics</SelectItem>
                          <SelectItem value="Physics">Physics</SelectItem>
                          <SelectItem value="Chemistry">Chemistry</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Computer">Computer Science</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <Select value={filters.status} onValueChange={(value) => setFilters({...filters, status: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Status</SelectItem>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="On Leave">On Leave</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Experience</Label>
                      <Select value={filters.experience} onValueChange={(value) => setFilters({...filters, experience: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All</SelectItem>
                          <SelectItem value="0-5">0-5 years</SelectItem>
                          <SelectItem value="5-10">5-10 years</SelectItem>
                          <SelectItem value="10+">10+ years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end mt-4 space-x-2">
                    <Button variant="outline" onClick={() => setFilters({ subject: "", status: "", experience: "" })}>
                      Clear Filters
                    </Button>
                    <Button onClick={() => setFilterOpen(false)}>Apply</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Tabs defaultValue="teachers">
            <TabsList>
              <TabsTrigger value="teachers">All Teachers</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="rankings">Rankings</TabsTrigger>
            </TabsList>

            <TabsContent value="teachers">
              {/* List View */}
              {viewMode === "list" && (
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Teacher</TableHead>
                          <TableHead>Employee ID</TableHead>
                          <TableHead>Specialization</TableHead>
                          <TableHead>Experience</TableHead>
                          <TableHead>Subjects</TableHead>
                          <TableHead>Rating</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTeachers.map((teacher) => (
                          <TableRow key={teacher.id}>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                                  <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                  <p className="font-medium">{teacher.name}</p>
                                  <p className="text-sm text-muted-foreground">{teacher.email}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>{teacher.employeeId}</TableCell>
                            <TableCell>{teacher.specialization}</TableCell>
                            <TableCell>{teacher.experience} years</TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {teacher.subjects.map((subject, idx) => (
                                  <Badge key={idx} variant="outline">{subject}</Badge>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-warning text-warning" />
                                <span className="font-medium">{teacher.rating}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="bg-success/10 text-success">{teacher.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => {
                                    setSelectedTeacher(teacher);
                                    setViewDetailsOpen(true);
                                  }}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => {
                                    setSelectedTeacher(teacher);
                                    setSubjectAssignOpen(true);
                                  }}>
                                    <BookOpen className="h-4 w-4 mr-2" />
                                    Assign Subjects
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Edit className="h-4 w-4 mr-2" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    className="text-destructive"
                                    onClick={() => {
                                      setSelectedTeacher(teacher);
                                      setDeleteConfirmOpen(true);
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              )}

              {/* Grid View */}
              {viewMode === "grid" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTeachers.map((teacher) => (
                    <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
                              <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{teacher.name}</h3>
                              <p className="text-sm text-muted-foreground">{teacher.employeeId}</p>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => {
                                setSelectedTeacher(teacher);
                                setViewDetailsOpen(true);
                              }}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center text-sm">
                            <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="text-muted-foreground truncate">{teacher.email}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="text-muted-foreground">{teacher.phone}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <BookOpen className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="text-muted-foreground">{teacher.specialization}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Experience</span>
                            <span className="font-medium">{teacher.experience} years</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Rating</span>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 fill-warning text-warning" />
                              <span className="font-medium">{teacher.rating}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-2">
                            {teacher.subjects.map((subject, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">{subject}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="performance">
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Performance Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="teacher" />
                      <YAxis yAxisId="left" orientation="left" />
                      <YAxis yAxisId="right" orientation="right" domain={[0, 5]} />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="classAvg" fill="#06B6D4" name="Class Average %" />
                      <Bar yAxisId="right" dataKey="rating" fill="#F59E0B" name="Rating (out of 5)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rankings">
              <Card>
                <CardHeader>
                  <CardTitle>Teacher Rankings</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>Teacher</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Student Rating</TableHead>
                        <TableHead>Class Average</TableHead>
                        <TableHead>Feedback Score</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {teachers.sort((a, b) => b.rating - a.rating).map((teacher, index) => (
                        <TableRow key={teacher.id}>
                          <TableCell>
                            <Badge className={index < 3 ? "bg-warning" : "bg-muted"}>
                              #{index + 1}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">{teacher.name}</TableCell>
                          <TableCell>{teacher.specialization}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 fill-warning text-warning" />
                              <span>{teacher.rating}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-success">85%</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={teacher.rating * 20} className="w-16 h-2" />
                              <span className="text-sm">{(teacher.rating * 20).toFixed(0)}%</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Add Teacher Dialog */}
          <Dialog open={addTeacherOpen} onOpenChange={setAddTeacherOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Teacher</DialogTitle>
                <DialogDescription>
                  Step {currentStep} of {totalSteps}
                </DialogDescription>
              </DialogHeader>

              <div className="mb-6">
                <Progress value={progressPercentage} className="h-2" />
              </div>

              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>First Name *</Label>
                      <Input placeholder="Enter first name" />
                    </div>
                    <div>
                      <Label>Last Name *</Label>
                      <Input placeholder="Enter last name" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Email *</Label>
                      <Input type="email" placeholder="teacher@sch.edu" />
                    </div>
                    <div>
                      <Label>Phone *</Label>
                      <Input type="tel" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Date of Birth *</Label>
                      <Input type="date" />
                    </div>
                    <div>
                      <Label>Gender *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Qualification *</Label>
                      <Input placeholder="e.g., M.Sc., Ph.D." />
                    </div>
                    <div>
                      <Label>Specialization *</Label>
                      <Input placeholder="e.g., Mathematics" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Experience (years) *</Label>
                      <Input type="number" placeholder="e.g., 5" />
                    </div>
                    <div>
                      <Label>Joining Date *</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div>
                    <Label>Employee ID *</Label>
                    <Input placeholder="e.g., TCH001" />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <Label>Address *</Label>
                    <Textarea placeholder="Enter complete address" rows={3} />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>City *</Label>
                      <Input placeholder="Enter city" />
                    </div>
                    <div>
                      <Label>State *</Label>
                      <Input placeholder="Enter state" />
                    </div>
                    <div>
                      <Label>Pincode *</Label>
                      <Input placeholder="Enter pincode" maxLength={6} />
                    </div>
                  </div>
                </div>
              )}

              <DialogFooter>
                {currentStep > 1 && (
                  <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                    Previous
                  </Button>
                )}
                {currentStep < totalSteps ? (
                  <Button onClick={() => setCurrentStep(currentStep + 1)}>
                    Next
                  </Button>
                ) : (
                  <Button onClick={handleAddTeacher}>
                    Add Teacher
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Subject Assignment Dialog */}
          <Dialog open={subjectAssignOpen} onOpenChange={setSubjectAssignOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Assign Subjects</DialogTitle>
                <DialogDescription>
                  Assign subjects and classes to {selectedTeacher?.name}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label>Select Subject</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                      <SelectItem value="chemistry">Chemistry</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Select Classes</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose classes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10a">10th - A</SelectItem>
                      <SelectItem value="10b">10th - B</SelectItem>
                      <SelectItem value="11a">11th - A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSubjectAssignOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAssignSubject}>
                  Assign
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Details Dialog */}
          <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Teacher Details</DialogTitle>
              </DialogHeader>
              {selectedTeacher && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-muted">
                      <img src={selectedTeacher.image} alt={selectedTeacher.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{selectedTeacher.name}</h3>
                      <p className="text-muted-foreground">{selectedTeacher.employeeId} • {selectedTeacher.qualification}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Email</Label>
                      <p className="font-medium">{selectedTeacher.email}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Phone</Label>
                      <p className="font-medium">{selectedTeacher.phone}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Experience</Label>
                      <p className="font-medium">{selectedTeacher.experience} years</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Rating</Label>
                      <div className="flex items-center space-x-1">
                        <Star className="h-5 w-5 fill-warning text-warning" />
                        <span className="font-medium text-lg">{selectedTeacher.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-muted-foreground">Subjects</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedTeacher.subjects.map((subject: string, idx: number) => (
                        <Badge key={idx}>{subject}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-muted-foreground">Assigned Classes</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedTeacher.classes.map((cls: string, idx: number) => (
                        <Badge key={idx} variant="outline">{cls}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Delete Confirmation */}
          <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete Teacher</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete {selectedTeacher?.name}? This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleDeleteTeacher}>
                  Delete
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}