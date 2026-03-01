import { useState } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  Grid3x3,
  List,
  Plus,
  Download,
  Upload,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  X,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Mail,
  Phone,
  MapPin,
  UserPlus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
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
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Progress } from "../../components/ui/progress";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Students() {
  const { isLoading, error, hasPermission } = useModuleStates();
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [addStudentOpen, setAddStudentOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [studentFormData, setStudentFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    class: "",
    section: "",
    rollNo: "",
    admissionDate: "",
    fatherName: "",
    fatherPhone: "",
    fatherEmail: "",
    motherName: "",
    motherPhone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [filters, setFilters] = useState({
    class: "",
    section: "",
    gender: "",
    status: ""
  });

  const students = [
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav.sharma@student.sch.edu",
      phone: "+91 98765 43210",
      class: "12th",
      section: "A",
      rollNo: "12A01",
      gender: "Male",
      dob: "2008-05-15",
      bloodGroup: "O+",
      admissionDate: "2020-04-01",
      attendance: 95,
      feeStatus: "Paid",
      parentName: "Mr. Rajesh Sharma",
      parentPhone: "+91 98765 43211",
      address: "123 MG Road, Delhi - 110001",
      status: "Active",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      id: 2,
      name: "Diya Patel",
      email: "diya.patel@student.sch.edu",
      phone: "+91 98765 43212",
      class: "11th",
      section: "B",
      rollNo: "11B02",
      gender: "Female",
      dob: "2009-08-22",
      bloodGroup: "A+",
      admissionDate: "2021-04-01",
      attendance: 92,
      feeStatus: "Pending",
      parentName: "Mrs. Priya Patel",
      parentPhone: "+91 98765 43213",
      address: "456 Park Street, Mumbai - 400001",
      status: "Active",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      id: 3,
      name: "Rohan Kumar",
      email: "rohan.kumar@student.sch.edu",
      phone: "+91 98765 43214",
      class: "10th",
      section: "A",
      rollNo: "10A03",
      gender: "Male",
      dob: "2010-12-10",
      bloodGroup: "B+",
      admissionDate: "2022-04-01",
      attendance: 88,
      feeStatus: "Paid",
      parentName: "Mr. Suresh Kumar",
      parentPhone: "+91 98765 43215",
      address: "789 Lake View, Bangalore - 560001",
      status: "Active",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
    },
    {
      id: 4,
      name: "Ananya Singh",
      email: "ananya.singh@student.sch.edu",
      phone: "+91 98765 43216",
      class: "9th",
      section: "C",
      rollNo: "09C04",
      gender: "Female",
      dob: "2011-03-18",
      bloodGroup: "AB+",
      admissionDate: "2023-04-01",
      attendance: 97,
      feeStatus: "Paid",
      parentName: "Dr. Amit Singh",
      parentPhone: "+91 98765 43217",
      address: "321 Green Avenue, Chennai - 600001",
      status: "Active",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    },
    {
      id: 5,
      name: "Vivek Iyer",
      email: "vivek.iyer@student.sch.edu",
      phone: "+91 98765 43218",
      class: "8th",
      section: "B",
      rollNo: "08B05",
      gender: "Male",
      dob: "2012-07-25",
      bloodGroup: "O-",
      admissionDate: "2024-04-01",
      attendance: 90,
      feeStatus: "Pending",
      parentName: "Mr. Krishna Iyer",
      parentPhone: "+91 98765 43219",
      address: "654 South Extension, Hyderabad - 500001",
      status: "Active",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.rollNo.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = !filters.class || student.class === filters.class;
    const matchesSection = !filters.section || student.section === filters.section;
    const matchesGender = !filters.gender || student.gender === filters.gender;
    const matchesStatus = !filters.status || student.status === filters.status;

    return matchesSearch && matchesClass && matchesSection && matchesGender && matchesStatus;
  });

  const handleAddStudent = () => {
    toast.success("Student added successfully!");
    setAddStudentOpen(false);
    setCurrentStep(1);
    setStudentFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      bloodGroup: "",
      class: "",
      section: "",
      rollNo: "",
      admissionDate: "",
      fatherName: "",
      fatherPhone: "",
      fatherEmail: "",
      motherName: "",
      motherPhone: "",
      address: "",
      city: "",
      state: "",
      pincode: ""
    });
  };

  const handleDeleteStudent = () => {
    toast.success("Student deleted successfully!");
    setDeleteConfirmOpen(false);
    setSelectedStudent(null);
  };

  const handleExportCSV = () => {
    toast.success("Exporting student data to CSV...");
  };

  const handleBulkUpload = () => {
    toast.success("Excel file uploaded successfully!");
  };

  const totalSteps = 4;
  const progressPercentage = (currentStep / totalSteps) * 100;

  if (filteredStudents.length === 0 && searchQuery === "" && Object.values(filters).every(v => !v)) {
    return (
      <AdminLayout>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Student Management</h1>
              <p className="text-muted-foreground">Manage all student records</p>
            </div>
          </div>

          {/* Empty State */}
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <Users className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Students Found</h3>
            <p className="text-muted-foreground mb-6 text-center max-w-md">
              Get started by adding your first student to the system
            </p>
            <Button onClick={() => setAddStudentOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add First Student
            </Button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Student Management</h1>
              <p className="text-muted-foreground">Manage all student records</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" onClick={handleBulkUpload}>
                <Upload className="h-4 w-4 mr-2" />
                Bulk Upload
              </Button>
              <Button onClick={() => setAddStudentOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-2xl font-bold">2,547</p>
                  </div>
                  <Users className="h-8 w-8 text-chart-1" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active</p>
                    <p className="text-2xl font-bold">2,495</p>
                  </div>
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">New This Month</p>
                    <p className="text-2xl font-bold">52</p>
                  </div>
                  <UserPlus className="h-8 w-8 text-accent" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Attendance</p>
                    <p className="text-2xl font-bold">94.2%</p>
                  </div>
                  <Calendar className="h-8 w-8 text-chart-3" />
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
                    placeholder="Search by name, email, or roll number..."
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

              {/* Advanced Filter Drawer */}
              {filterOpen && (
                <div className="mt-4 p-4 border rounded-lg bg-muted/50">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label>Class</Label>
                      <Select value={filters.class} onValueChange={(value) => setFilters({...filters, class: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Classes" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Classes</SelectItem>
                          <SelectItem value="12th">12th</SelectItem>
                          <SelectItem value="11th">11th</SelectItem>
                          <SelectItem value="10th">10th</SelectItem>
                          <SelectItem value="9th">9th</SelectItem>
                          <SelectItem value="8th">8th</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Section</Label>
                      <Select value={filters.section} onValueChange={(value) => setFilters({...filters, section: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="All Sections" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Sections</SelectItem>
                          <SelectItem value="A">Section A</SelectItem>
                          <SelectItem value="B">Section B</SelectItem>
                          <SelectItem value="C">Section C</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Gender</Label>
                      <Select value={filters.gender} onValueChange={(value) => setFilters({...filters, gender: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="All" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All</SelectItem>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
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
                          <SelectItem value="Inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end mt-4 space-x-2">
                    <Button variant="outline" onClick={() => setFilters({ class: "", section: "", gender: "", status: "" })}>
                      Clear Filters
                    </Button>
                    <Button onClick={() => setFilterOpen(false)}>Apply</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* List View */}
          {viewMode === "list" && (
            <Card>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Class/Section</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Attendance</TableHead>
                      <TableHead>Fee Status</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                              <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-muted-foreground">{student.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{student.rollNo}</TableCell>
                        <TableCell>{student.class} - {student.section}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <p>{student.phone}</p>
                            <p className="text-muted-foreground">{student.parentName}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm font-medium">{student.attendance}%</span>
                            </div>
                            <Progress value={student.attendance} className="h-1" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={student.feeStatus === "Paid" ? "bg-success" : "bg-warning"}>
                            {student.feeStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{student.status}</Badge>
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
                                setSelectedStudent(student);
                                setViewDetailsOpen(true);
                              }}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-destructive"
                                onClick={() => {
                                  setSelectedStudent(student);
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

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredStudents.length} of {students.length} students
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">Previous</Button>
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">Next</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudents.map((student) => (
                <Card key={student.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
                          <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{student.name}</h3>
                          <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                          <Badge variant="outline" className="mt-1">{student.class} - {student.section}</Badge>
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
                            setSelectedStudent(student);
                            setViewDetailsOpen(true);
                          }}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => {
                              setSelectedStudent(student);
                              setDeleteConfirmOpen(true);
                            }}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span className="text-muted-foreground">{student.email}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span className="text-muted-foreground">{student.phone}</span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Attendance</span>
                          <span className="font-medium">{student.attendance}%</span>
                        </div>
                        <Progress value={student.attendance} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Fee Status</span>
                        <Badge className={student.feeStatus === "Paid" ? "bg-success" : "bg-warning"}>
                          {student.feeStatus}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Add Student Multi-Step Wizard Dialog */}
          <Dialog open={addStudentOpen} onOpenChange={setAddStudentOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
                <DialogDescription>
                  Fill in the student details. Step {currentStep} of {totalSteps}
                </DialogDescription>
              </DialogHeader>

              {/* Progress Bar */}
              <div className="mb-6">
                <Progress value={progressPercentage} className="h-2" />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>Basic Info</span>
                  <span>Academic</span>
                  <span>Parent Details</span>
                  <span>Address</span>
                </div>
              </div>

              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>First Name *</Label>
                      <Input 
                        value={studentFormData.firstName}
                        onChange={(e) => setStudentFormData({...studentFormData, firstName: e.target.value})}
                        placeholder="Enter first name"
                      />
                    </div>
                    <div>
                      <Label>Last Name *</Label>
                      <Input 
                        value={studentFormData.lastName}
                        onChange={(e) => setStudentFormData({...studentFormData, lastName: e.target.value})}
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Email *</Label>
                      <Input 
                        type="email"
                        value={studentFormData.email}
                        onChange={(e) => setStudentFormData({...studentFormData, email: e.target.value})}
                        placeholder="student@email.com"
                      />
                    </div>
                    <div>
                      <Label>Phone *</Label>
                      <Input 
                        type="tel"
                        value={studentFormData.phone}
                        onChange={(e) => setStudentFormData({...studentFormData, phone: e.target.value})}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Date of Birth *</Label>
                      <Input 
                        type="date"
                        value={studentFormData.dob}
                        onChange={(e) => setStudentFormData({...studentFormData, dob: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label>Gender *</Label>
                      <Select value={studentFormData.gender} onValueChange={(value) => setStudentFormData({...studentFormData, gender: value})}>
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
                  <div>
                    <Label>Blood Group</Label>
                    <Select value={studentFormData.bloodGroup} onValueChange={(value) => setStudentFormData({...studentFormData, bloodGroup: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 2: Academic Details */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Class *</Label>
                      <Select value={studentFormData.class} onValueChange={(value) => setStudentFormData({...studentFormData, class: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Nursery">Nursery</SelectItem>
                          <SelectItem value="KG">KG</SelectItem>
                          <SelectItem value="1st">1st</SelectItem>
                          <SelectItem value="2nd">2nd</SelectItem>
                          <SelectItem value="3rd">3rd</SelectItem>
                          <SelectItem value="4th">4th</SelectItem>
                          <SelectItem value="5th">5th</SelectItem>
                          <SelectItem value="6th">6th</SelectItem>
                          <SelectItem value="7th">7th</SelectItem>
                          <SelectItem value="8th">8th</SelectItem>
                          <SelectItem value="9th">9th</SelectItem>
                          <SelectItem value="10th">10th</SelectItem>
                          <SelectItem value="11th">11th</SelectItem>
                          <SelectItem value="12th">12th</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Section *</Label>
                      <Select value={studentFormData.section} onValueChange={(value) => setStudentFormData({...studentFormData, section: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select section" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A">A</SelectItem>
                          <SelectItem value="B">B</SelectItem>
                          <SelectItem value="C">C</SelectItem>
                          <SelectItem value="D">D</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Roll Number *</Label>
                      <Input 
                        value={studentFormData.rollNo}
                        onChange={(e) => setStudentFormData({...studentFormData, rollNo: e.target.value})}
                        placeholder="e.g., 12A01"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Admission Date *</Label>
                    <Input 
                      type="date"
                      value={studentFormData.admissionDate}
                      onChange={(e) => setStudentFormData({...studentFormData, admissionDate: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Parent Details */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-3">Father's Details</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Father's Name *</Label>
                        <Input 
                          value={studentFormData.fatherName}
                          onChange={(e) => setStudentFormData({...studentFormData, fatherName: e.target.value})}
                          placeholder="Enter father's name"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Father's Phone *</Label>
                          <Input 
                            type="tel"
                            value={studentFormData.fatherPhone}
                            onChange={(e) => setStudentFormData({...studentFormData, fatherPhone: e.target.value})}
                            placeholder="+91 XXXXX XXXXX"
                          />
                        </div>
                        <div>
                          <Label>Father's Email</Label>
                          <Input 
                            type="email"
                            value={studentFormData.fatherEmail}
                            onChange={(e) => setStudentFormData({...studentFormData, fatherEmail: e.target.value})}
                            placeholder="father@email.com"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Mother's Details</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Mother's Name *</Label>
                        <Input 
                          value={studentFormData.motherName}
                          onChange={(e) => setStudentFormData({...studentFormData, motherName: e.target.value})}
                          placeholder="Enter mother's name"
                        />
                      </div>
                      <div>
                        <Label>Mother's Phone</Label>
                        <Input 
                          type="tel"
                          value={studentFormData.motherPhone}
                          onChange={(e) => setStudentFormData({...studentFormData, motherPhone: e.target.value})}
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Address */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div>
                    <Label>Address *</Label>
                    <Textarea 
                      value={studentFormData.address}
                      onChange={(e) => setStudentFormData({...studentFormData, address: e.target.value})}
                      placeholder="Enter complete address"
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>City *</Label>
                      <Input 
                        value={studentFormData.city}
                        onChange={(e) => setStudentFormData({...studentFormData, city: e.target.value})}
                        placeholder="Enter city"
                      />
                    </div>
                    <div>
                      <Label>State *</Label>
                      <Input 
                        value={studentFormData.state}
                        onChange={(e) => setStudentFormData({...studentFormData, state: e.target.value})}
                        placeholder="Enter state"
                      />
                    </div>
                    <div>
                      <Label>Pincode *</Label>
                      <Input 
                        value={studentFormData.pincode}
                        onChange={(e) => setStudentFormData({...studentFormData, pincode: e.target.value})}
                        placeholder="Enter pincode"
                        maxLength={6}
                      />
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
                  <Button onClick={handleAddStudent}>
                    Add Student
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Student Details Dialog */}
          <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Student Details</DialogTitle>
              </DialogHeader>
              {selectedStudent && (
                <Tabs defaultValue="overview">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="academic">Academic</TabsTrigger>
                    <TabsTrigger value="attendance">Attendance</TabsTrigger>
                    <TabsTrigger value="parent">Parent</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="space-y-4 mt-4">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-muted">
                        <img src={selectedStudent.image} alt={selectedStudent.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{selectedStudent.name}</h3>
                        <p className="text-muted-foreground">{selectedStudent.rollNo} • {selectedStudent.class} - {selectedStudent.section}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-muted-foreground">Email</Label>
                        <p className="font-medium">{selectedStudent.email}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Phone</Label>
                        <p className="font-medium">{selectedStudent.phone}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Date of Birth</Label>
                        <p className="font-medium">{new Date(selectedStudent.dob).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Blood Group</Label>
                        <p className="font-medium">{selectedStudent.bloodGroup}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Gender</Label>
                        <p className="font-medium">{selectedStudent.gender}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Admission Date</Label>
                        <p className="font-medium">{new Date(selectedStudent.admissionDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div>
                      <Label className="text-muted-foreground">Address</Label>
                      <p className="font-medium">{selectedStudent.address}</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="academic">
                    <div className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Overall Grade</p>
                            <p className="text-3xl font-bold text-accent">A+</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Class Rank</p>
                            <p className="text-3xl font-bold text-success">#3</p>
                          </CardContent>
                        </Card>
                      </div>
                      <p className="text-sm text-muted-foreground">Academic history will be displayed here.</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="attendance">
                    <div className="space-y-4 mt-4">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-sm text-muted-foreground">Overall Attendance</p>
                            <p className="text-2xl font-bold">{selectedStudent.attendance}%</p>
                          </div>
                          <Progress value={selectedStudent.attendance} className="h-2" />
                        </CardContent>
                      </Card>
                      <p className="text-sm text-muted-foreground">Detailed attendance records will be displayed here.</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="parent">
                    <div className="space-y-4 mt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-muted-foreground">Parent Name</Label>
                          <p className="font-medium">{selectedStudent.parentName}</p>
                        </div>
                        <div>
                          <Label className="text-muted-foreground">Parent Phone</Label>
                          <p className="font-medium">{selectedStudent.parentPhone}</p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              )}
            </DialogContent>
          </Dialog>

          {/* Delete Confirmation Dialog */}
          <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete Student</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete {selectedStudent?.name}? This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteConfirmOpen(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleDeleteStudent}>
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