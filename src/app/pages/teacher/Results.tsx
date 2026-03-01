import { useState } from "react";
import {
  BookOpen,
  Upload,
  Download,
  Edit,
  Check,
  AlertCircle,
  TrendingUp,
  Users,
  BarChart3,
  FileSpreadsheet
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { toast } from "sonner";

export default function TeacherResults() {
  const [markEntryOpen, setMarkEntryOpen] = useState(false);
  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState("10A");
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");

  const stats = [
    {
      title: "My Subjects",
      value: "3",
      icon: BookOpen,
      color: "bg-chart-1"
    },
    {
      title: "Marks Entered",
      value: "125",
      icon: Check,
      color: "bg-success"
    },
    {
      title: "Pending",
      value: "15",
      icon: AlertCircle,
      color: "bg-warning"
    },
    {
      title: "Avg Performance",
      value: "78.5%",
      icon: TrendingUp,
      color: "bg-accent"
    }
  ];

  const mySubjects = [
    {
      id: 1,
      subject: "Mathematics",
      class: "10th - A",
      students: 45,
      marksEntered: 45,
      avgScore: 78.5,
      status: "Completed"
    },
    {
      id: 2,
      subject: "Mathematics",
      class: "10th - B",
      students: 42,
      marksEntered: 30,
      avgScore: 0,
      status: "In Progress"
    },
    {
      id: 3,
      subject: "Statistics",
      class: "11th - A",
      students: 38,
      marksEntered: 0,
      avgScore: 0,
      status: "Not Started"
    }
  ];

  const students = [
    { rollNo: "10A01", name: "Aarav Sharma", marks: 95, maxMarks: 100 },
    { rollNo: "10A02", name: "Diya Patel", marks: 88, maxMarks: 100 },
    { rollNo: "10A03", name: "Rohan Kumar", marks: 72, maxMarks: 100 },
    { rollNo: "10A04", name: "Ananya Singh", marks: 91, maxMarks: 100 },
    { rollNo: "10A05", name: "Vivek Iyer", marks: 85, maxMarks: 100 }
  ];

  const performanceData = [
    { range: "90-100", count: 8 },
    { range: "80-89", count: 15 },
    { range: "70-79", count: 12 },
    { range: "60-69", count: 7 },
    { range: "Below 60", count: 3 }
  ];

  const handleSaveMarks = () => {
    toast.success("Marks saved successfully!");
    setMarkEntryOpen(false);
  };

  const handleBulkUpload = () => {
    toast.success("Marks uploaded successfully!");
    setBulkUploadOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Result Management</h1>
              <p className="text-sm text-muted-foreground">Manage marks and view performance</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => setBulkUploadOpen(true)}>
                <Upload className="h-4 w-4 mr-2" />
                Bulk Upload
              </Button>
              <Button onClick={() => setMarkEntryOpen(true)}>
                <Edit className="h-4 w-4 mr-2" />
                Enter Marks
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="subjects">
          <TabsList>
            <TabsTrigger value="subjects">My Subjects</TabsTrigger>
            <TabsTrigger value="marks">Mark Entry</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* My Subjects Tab */}
          <TabsContent value="subjects" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Assigned Subjects</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Total Students</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Avg Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mySubjects.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.subject}</TableCell>
                        <TableCell>{item.class}</TableCell>
                        <TableCell>{item.students}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 bg-muted rounded-full h-2 w-24">
                              <div 
                                className="bg-accent h-2 rounded-full"
                                style={{ width: `${(item.marksEntered / item.students) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {item.marksEntered}/{item.students}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {item.avgScore > 0 ? `${item.avgScore}%` : "-"}
                        </TableCell>
                        <TableCell>
                          <Badge className={
                            item.status === "Completed" ? "bg-success" :
                            item.status === "In Progress" ? "bg-warning" :
                            "bg-muted"
                          }>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              setSelectedClass(item.class);
                              setSelectedSubject(item.subject);
                              setMarkEntryOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Enter Marks
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mark Entry Tab */}
          <TabsContent value="marks" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Student Marks - {selectedClass} ({selectedSubject})</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10A">10th - A</SelectItem>
                        <SelectItem value="10B">10th - B</SelectItem>
                        <SelectItem value="11A">11th - A</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-muted/50 p-4 rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Students</p>
                      <p className="text-2xl font-bold">{students.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Maximum Marks</p>
                      <p className="text-2xl font-bold">100</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Average</p>
                      <p className="text-2xl font-bold">86.2</p>
                    </div>
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Roll No</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Marks Obtained</TableHead>
                        <TableHead>Percentage</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student) => (
                        <TableRow key={student.rollNo}>
                          <TableCell>{student.rollNo}</TableCell>
                          <TableCell className="font-medium">{student.name}</TableCell>
                          <TableCell>
                            <Input 
                              type="number" 
                              defaultValue={student.marks}
                              className="w-24"
                              max={student.maxMarks}
                            />
                          </TableCell>
                          <TableCell>{((student.marks / student.maxMarks) * 100).toFixed(1)}%</TableCell>
                          <TableCell>
                            <Badge className={
                              student.marks >= 90 ? "bg-success" :
                              student.marks >= 75 ? "bg-chart-1" :
                              student.marks >= 60 ? "bg-warning" :
                              "bg-destructive"
                            }>
                              {student.marks >= 90 ? "A+" :
                               student.marks >= 75 ? "A" :
                               student.marks >= 60 ? "B" : "C"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="outline">Cancel</Button>
                    <Button onClick={() => toast.success("Marks saved successfully!")}>
                      <Check className="h-4 w-4 mr-2" />
                      Save All Marks
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Marks Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#06B6D4" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={[
                      { test: "Test 1", avg: 75 },
                      { test: "Test 2", avg: 78 },
                      { test: "Mid Term", avg: 82 },
                      { test: "Test 3", avg: 85 },
                      { test: "Terminal", avg: 86 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="test" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="avg" stroke="#06B6D4" strokeWidth={2} name="Class Average" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-success/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Students Above 90%</p>
                    <p className="text-3xl font-bold text-success">8</p>
                    <p className="text-xs text-muted-foreground mt-1">17.8% of class</p>
                  </div>
                  <div className="text-center p-4 bg-warning/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Students 60-89%</p>
                    <p className="text-3xl font-bold text-warning">34</p>
                    <p className="text-xs text-muted-foreground mt-1">75.6% of class</p>
                  </div>
                  <div className="text-center p-4 bg-destructive/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Below 60%</p>
                    <p className="text-3xl font-bold text-destructive">3</p>
                    <p className="text-xs text-muted-foreground mt-1">6.7% of class</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Mark Entry Dialog */}
        <Dialog open={markEntryOpen} onOpenChange={setMarkEntryOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Enter Marks - {selectedSubject}</DialogTitle>
              <DialogDescription>
                Class: {selectedClass}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Exam Type</Label>
                  <Select defaultValue="terminal">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unit">Unit Test</SelectItem>
                      <SelectItem value="midterm">Mid Term</SelectItem>
                      <SelectItem value="terminal">Terminal Exam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Maximum Marks</Label>
                  <Input type="number" defaultValue="100" />
                </div>
                <div>
                  <Label>Passing Marks</Label>
                  <Input type="number" defaultValue="33" />
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Marks</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.rollNo}>
                        <TableCell>{student.rollNo}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell>
                          <Input type="number" placeholder="0" className="w-24" max={100} />
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">Not Entered</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setMarkEntryOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveMarks}>
                Save Marks
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Bulk Upload Dialog */}
        <Dialog open={bulkUploadOpen} onOpenChange={setBulkUploadOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Bulk Upload Marks</DialogTitle>
              <DialogDescription>
                Upload marks using Excel file
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Class</Label>
                  <Select defaultValue="10A">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10A">10th - A</SelectItem>
                      <SelectItem value="10B">10th - B</SelectItem>
                      <SelectItem value="11A">11th - A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Subject</Label>
                  <Select defaultValue="math">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="science">Science</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-accent transition-colors cursor-pointer">
                <FileSpreadsheet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">Excel files only (.xlsx, .xls)</p>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-sm">Instructions:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Download the template file first</li>
                  <li>• Fill marks in the correct columns</li>
                  <li>• Do not modify roll numbers or names</li>
                  <li>• Save and upload the file</li>
                </ul>
                <Button variant="link" size="sm" className="p-0 h-auto mt-2">
                  <Download className="h-3 w-3 mr-1" />
                  Download Template
                </Button>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setBulkUploadOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleBulkUpload}>
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
