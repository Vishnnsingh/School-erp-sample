import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { 
  BookOpen, 
  Plus, 
  FileText, 
  CheckCircle, 
  Upload, 
  Clock, 
  Search, 
  Users, 
  Calendar, 
  Award, 
  Eye, 
  Download 
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  class: string;
  teacher: string;
  assignDate: string;
  dueDate: string;
  totalMarks: number;
  totalStudents: number;
  submitted: number;
  pending: number;
  graded: number;
  status: "active" | "closed" | "draft";
}

interface Submission {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  studentId: string;
  studentName: string;
  class: string;
  submitDate: string;
  status: "submitted" | "late" | "graded";
  marks?: number;
  feedback?: string;
  fileUrl?: string;
}

const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "Quadratic Equations - Problem Set",
    description: "Solve 15 problems on quadratic equations covering all types",
    subject: "Mathematics",
    class: "Class 10-A",
    teacher: "Mrs. Sharma",
    assignDate: "2026-02-20",
    dueDate: "2026-02-27",
    totalMarks: 50,
    totalStudents: 35,
    submitted: 28,
    pending: 7,
    graded: 20,
    status: "active",
  },
  {
    id: "2",
    title: "Essay on Climate Change",
    description: "Write a 500-word essay on the impact of climate change",
    subject: "English",
    class: "Class 10-A",
    teacher: "Mr. Kumar",
    assignDate: "2026-02-18",
    dueDate: "2026-02-25",
    totalMarks: 25,
    totalStudents: 35,
    submitted: 35,
    pending: 0,
    graded: 30,
    status: "closed",
  },
  {
    id: "3",
    title: "Physics Lab Report - Newton's Laws",
    description: "Complete lab report on verification of Newton's laws of motion",
    subject: "Physics",
    class: "Class 11-A",
    teacher: "Dr. Patel",
    assignDate: "2026-02-25",
    dueDate: "2026-03-05",
    totalMarks: 30,
    totalStudents: 30,
    submitted: 15,
    pending: 15,
    graded: 8,
    status: "active",
  },
];

const mockSubmissions: Submission[] = [
  {
    id: "1",
    assignmentId: "1",
    assignmentTitle: "Quadratic Equations - Problem Set",
    studentId: "STU001",
    studentName: "Rahul Sharma",
    class: "Class 10-A",
    submitDate: "2026-02-26",
    status: "graded",
    marks: 45,
    feedback: "Excellent work! Clear understanding of concepts.",
    fileUrl: "assignment_rahul.pdf",
  },
  {
    id: "2",
    assignmentId: "1",
    assignmentTitle: "Quadratic Equations - Problem Set",
    studentId: "STU002",
    studentName: "Priya Patel",
    class: "Class 10-A",
    submitDate: "2026-02-28",
    status: "late",
    fileUrl: "assignment_priya.pdf",
  },
  {
    id: "3",
    assignmentId: "1",
    assignmentTitle: "Quadratic Equations - Problem Set",
    studentId: "STU003",
    studentName: "Amit Kumar",
    class: "Class 10-A",
    submitDate: "2026-02-25",
    status: "submitted",
    fileUrl: "assignment_amit.pdf",
  },
];

export default function Assignments() {
  const [assignments, setAssignments] = useState(mockAssignments);
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const { isLoading, error, hasPermission } = useModuleStates();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterClass, setFilterClass] = useState("all");
  const [filterSubject, setFilterSubject] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [viewSubmissionsOpen, setViewSubmissionsOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [gradeOpen, setGradeOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  const [newAssignment, setNewAssignment] = useState({
    title: "",
    description: "",
    subject: "",
    class: "",
    dueDate: "",
    totalMarks: 100,
  });

  const [grading, setGrading] = useState({
    marks: 0,
    feedback: "",
  });

  const classes = ["All", "Class 10-A", "Class 10-B", "Class 9-A", "Class 9-B"];
  const subjects = ["All", "Mathematics", "English", "Physics", "Chemistry", "Biology"];

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch =
      searchQuery === "" ||
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass = filterClass === "all" || filterClass === "All" || assignment.class === filterClass;
    const matchesSubject = filterSubject === "all" || filterSubject === "All" || assignment.subject === filterSubject;
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "active" && assignment.status === "active") ||
      (activeTab === "closed" && assignment.status === "closed") ||
      (activeTab === "draft" && assignment.status === "draft");

    return matchesSearch && matchesClass && matchesSubject && matchesTab;
  });

  const totalAssignments = assignments.length;
  const activeAssignments = assignments.filter((a) => a.status === "active").length;
  const totalSubmissions = submissions.length;
  const pendingGrading = submissions.filter((s) => s.status !== "graded").length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "closed":
        return <Badge className="bg-gray-100 text-gray-700">Closed</Badge>;
      case "draft":
        return <Badge className="bg-blue-100 text-blue-700">Draft</Badge>;
      default:
        return null;
    }
  };

  const getSubmissionStatusBadge = (status: string) => {
    switch (status) {
      case "submitted":
        return <Badge className="bg-blue-100 text-blue-700">Submitted</Badge>;
      case "late":
        return <Badge className="bg-orange-100 text-orange-700">Late</Badge>;
      case "graded":
        return <Badge className="bg-green-100 text-green-700">Graded</Badge>;
      default:
        return null;
    }
  };

  const handleCreateAssignment = () => {
    if (!newAssignment.title || !newAssignment.subject || !newAssignment.class) {
      toast.error("Please fill all required fields");
      return;
    }

    const assignment: Assignment = {
      id: Date.now().toString(),
      ...newAssignment,
      teacher: "Current Teacher",
      assignDate: new Date().toISOString().split("T")[0],
      totalStudents: 35,
      submitted: 0,
      pending: 35,
      graded: 0,
      status: "active",
    };

    setAssignments([assignment, ...assignments]);
    setCreateOpen(false);
    setNewAssignment({
      title: "",
      description: "",
      subject: "",
      class: "",
      dueDate: "",
      totalMarks: 100,
    });
    toast.success("Assignment created successfully");
  };

  const openViewSubmissions = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setViewSubmissionsOpen(true);
  };

  const openGradeSubmission = (submission: Submission) => {
    setSelectedSubmission(submission);
    setGrading({ marks: submission.marks || 0, feedback: submission.feedback || "" });
    setGradeOpen(true);
  };

  const handleGradeSubmission = () => {
    if (!selectedSubmission) return;

    setSubmissions(
      submissions.map((sub) =>
        sub.id === selectedSubmission.id
          ? { ...sub, status: "graded" as const, marks: grading.marks, feedback: grading.feedback }
          : sub
      )
    );

    setGradeOpen(false);
    toast.success("Submission graded successfully");
  };

  const getCompletionPercentage = (assignment: Assignment) => {
    return Math.round((assignment.submitted / assignment.totalStudents) * 100);
  };

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-primary/10">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Assignment & Homework</h1>
                  <p className="text-muted-foreground">
                    Manage assignments, submissions, and grading
                  </p>
                </div>
              </div>
              <Button onClick={() => setCreateOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Assignment
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Assignments</p>
                    <p className="text-2xl font-bold">{totalAssignments}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Active</p>
                    <p className="text-2xl font-bold text-green-600">{activeAssignments}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Submissions</p>
                    <p className="text-2xl font-bold text-purple-600">{totalSubmissions}</p>
                  </div>
                  <Upload className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Pending Grading</p>
                    <p className="text-2xl font-bold text-orange-600">{pendingGrading}</p>
                  </div>
                  <Clock className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative col-span-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search assignments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterClass} onValueChange={setFilterClass}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls} value={cls}>
                        {cls}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterSubject} onValueChange={setFilterSubject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Main Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="all">All ({assignments.length})</TabsTrigger>
              <TabsTrigger value="active">
                Active ({assignments.filter((a) => a.status === "active").length})
              </TabsTrigger>
              <TabsTrigger value="closed">
                Closed ({assignments.filter((a) => a.status === "closed").length})
              </TabsTrigger>
              <TabsTrigger value="draft">
                Draft ({assignments.filter((a) => a.status === "draft").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab}>
              {filteredAssignments.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No assignments found</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {searchQuery || filterClass !== "all" || filterSubject !== "all"
                        ? "Try adjusting your filters"
                        : "Create your first assignment to get started"}
                    </p>
                    <Button onClick={() => setCreateOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Assignment
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {filteredAssignments.map((assignment) => (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-semibold">{assignment.title}</h3>
                                {getStatusBadge(assignment.status)}
                              </div>
                              <p className="text-sm text-muted-foreground mb-3">
                                {assignment.description}
                              </p>
                              <div className="flex items-center gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                                  <span>{assignment.subject}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4 text-muted-foreground" />
                                  <span>{assignment.class}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <span>Due: {assignment.dueDate}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Award className="h-4 w-4 text-muted-foreground" />
                                  <span>{assignment.totalMarks} marks</span>
                                </div>
                              </div>
                            </div>
                            <Button onClick={() => openViewSubmissions(assignment)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Submissions
                            </Button>
                          </div>

                          {/* Progress Bar */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Submission Progress</span>
                              <span className="font-medium">
                                {assignment.submitted}/{assignment.totalStudents} ({getCompletionPercentage(assignment)}%)
                              </span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full transition-all"
                                style={{ width: `${getCompletionPercentage(assignment)}%` }}
                              />
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-green-600">
                                {assignment.submitted}
                              </p>
                              <p className="text-xs text-muted-foreground">Submitted</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-orange-600">
                                {assignment.pending}
                              </p>
                              <p className="text-xs text-muted-foreground">Pending</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-blue-600">
                                {assignment.graded}
                              </p>
                              <p className="text-xs text-muted-foreground">Graded</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Create Assignment Dialog */}
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Assignment</DialogTitle>
                <DialogDescription>
                  Create a new assignment for your students
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Title *</label>
                  <Input
                    placeholder="Assignment title"
                    value={newAssignment.title}
                    onChange={(e) =>
                      setNewAssignment({ ...newAssignment, title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Description *</label>
                  <Textarea
                    placeholder="Detailed description and instructions"
                    value={newAssignment.description}
                    onChange={(e) =>
                      setNewAssignment({ ...newAssignment, description: e.target.value })
                    }
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Subject *</label>
                    <Select
                      value={newAssignment.subject}
                      onValueChange={(value) =>
                        setNewAssignment({ ...newAssignment, subject: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.slice(1).map((subject) => (
                          <SelectItem key={subject} value={subject}>
                            {subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Class *</label>
                    <Select
                      value={newAssignment.class}
                      onValueChange={(value) =>
                        setNewAssignment({ ...newAssignment, class: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.slice(1).map((cls) => (
                          <SelectItem key={cls} value={cls}>
                            {cls}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Due Date *</label>
                    <Input
                      type="date"
                      value={newAssignment.dueDate}
                      onChange={(e) =>
                        setNewAssignment({ ...newAssignment, dueDate: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Total Marks *</label>
                    <Input
                      type="number"
                      placeholder="100"
                      value={newAssignment.totalMarks}
                      onChange={(e) =>
                        setNewAssignment({
                          ...newAssignment,
                          totalMarks: parseInt(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateAssignment}>Create Assignment</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* View Submissions Dialog */}
          <Dialog open={viewSubmissionsOpen} onOpenChange={setViewSubmissionsOpen}>
            <DialogContent className="max-w-4xl">
              {selectedAssignment && (
                <>
                  <DialogHeader>
                    <DialogTitle>{selectedAssignment.title}</DialogTitle>
                    <DialogDescription>
                      Submissions from {selectedAssignment.class}
                    </DialogDescription>
                  </DialogHeader>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Submit Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Marks</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {submissions
                        .filter((sub) => sub.assignmentId === selectedAssignment.id)
                        .map((submission) => (
                          <TableRow key={submission.id}>
                            <TableCell className="font-medium">
                              {submission.studentName}
                            </TableCell>
                            <TableCell>{submission.submitDate}</TableCell>
                            <TableCell>{getSubmissionStatusBadge(submission.status)}</TableCell>
                            <TableCell>
                              {submission.marks !== undefined ? (
                                <span className="font-semibold">
                                  {submission.marks}/{selectedAssignment.totalMarks}
                                </span>
                              ) : (
                                "-"
                              )}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                                {submission.status !== "graded" && (
                                  <Button
                                    size="sm"
                                    onClick={() => openGradeSubmission(submission)}
                                  >
                                    Grade
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </>
              )}
            </DialogContent>
          </Dialog>

          {/* Grade Submission Dialog */}
          <Dialog open={gradeOpen} onOpenChange={setGradeOpen}>
            <DialogContent>
              {selectedSubmission && selectedAssignment && (
                <>
                  <DialogHeader>
                    <DialogTitle>Grade Submission</DialogTitle>
                    <DialogDescription>
                      {selectedSubmission.studentName} - {selectedAssignment.title}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Marks (out of {selectedAssignment.totalMarks})
                      </label>
                      <Input
                        type="number"
                        max={selectedAssignment.totalMarks}
                        value={grading.marks}
                        onChange={(e) =>
                          setGrading({ ...grading, marks: parseInt(e.target.value) || 0 })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Feedback</label>
                      <Textarea
                        placeholder="Write feedback for the student..."
                        value={grading.feedback}
                        onChange={(e) => setGrading({ ...grading, feedback: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setGradeOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleGradeSubmission}>Submit Grade</Button>
                  </DialogFooter>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </ModuleWrapper>
  );
}