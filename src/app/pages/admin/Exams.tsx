import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Exams() {
  const [activeTab, setActiveTab] = useState("schedule");
  const [createExamOpen, setCreateExamOpen] = useState(false);
  const [hallTicketOpen, setHallTicketOpen] = useState(false);
  const [seatingOpen, setSeatingOpen] = useState(false);
  const { isLoading, error, hasPermission } = useModuleStates();

  const [examFormData, setExamFormData] = useState({
    name: "",
    type: "",
    startDate: "",
    endDate: "",
    class: "",
    totalMarks: "",
    passingMarks: ""
  });

  const stats = [
    { title: "Upcoming Exams", value: "3", icon: Calendar, color: "bg-blue-100 dark:bg-blue-900" },
    { title: "Hall Tickets", value: "1,250", icon: FileText, color: "bg-green-100 dark:bg-green-900" },
    { title: "Examiners", value: "45", icon: Users, color: "bg-purple-100 dark:bg-purple-900" },
    { title: "Exam Rooms", value: "28", icon: ClipboardList, color: "bg-orange-100 dark:bg-orange-900" }
  ];

  const exams = [
    {
      id: 1,
      name: "Mid Term Examination",
      type: "Mid Term",
      class: "12",
      startDate: "2026-03-10",
      endDate: "2026-03-20",
      subjects: 6,
      students: 250,
      status: "Scheduled"
    },
    {
      id: 2,
      name: "Final Examination",
      type: "Final",
      class: "11",
      startDate: "2026-04-01",
      endDate: "2026-04-15",
      subjects: 6,
      students: 280,
      status: "Scheduled"
    },
    {
      id: 3,
      name: "Unit Test 2",
      type: "Unit Test",
      class: "10",
      startDate: "2026-03-05",
      endDate: "2026-03-08",
      subjects: 5,
      students: 300,
      status: "Ongoing"
    }
  ];

  const schedule = [
    {
      date: "2026-03-10",
      subject: "Mathematics",
      time: "09:00 AM - 12:00 PM",
      room: "Room 101-105",
      invigilators: "Mr. Sharma, Mrs. Patel"
    },
    {
      date: "2026-03-12",
      subject: "Physics",
      time: "09:00 AM - 12:00 PM",
      room: "Room 101-105",
      invigilators: "Dr. Kumar, Ms. Singh"
    },
    {
      date: "2026-03-14",
      subject: "Chemistry",
      time: "09:00 AM - 12:00 PM",
      room: "Room 101-105",
      invigilators: "Mr. Verma, Mrs. Desai"
    }
  ];

  const createExam = () => {
    if (!examFormData.name || !examFormData.type || !examFormData.startDate || !examFormData.endDate) {
      toast.error("Please fill all required fields");
      return;
    }

    toast.success("Exam created successfully");
    setCreateExamOpen(false);
    setExamFormData({
      name: "",
      type: "",
      startDate: "",
      endDate: "",
      class: "",
      totalMarks: "",
      passingMarks: ""
    });
  };

  const generateHallTickets = () => {
    toast.success("Generating hall tickets for 250 students...");
    setHallTicketOpen(false);
  };

  const generateSeating = () => {
    toast.success("Seating arrangement generated successfully");
    setSeatingOpen(false);
  };

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Exam Management</h1>
              <p className="text-muted-foreground">Schedule and manage examinations</p>
            </div>
            <Button onClick={() => setCreateExamOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Exam
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.title}</div>
                    </div>
                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="schedule">Exam Schedule</TabsTrigger>
              <TabsTrigger value="hallticket">Hall Tickets</TabsTrigger>
              <TabsTrigger value="seating">Seating</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
            </TabsList>

            {/* Schedule Tab */}
            <TabsContent value="schedule" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Exams</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exam Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Date Range</TableHead>
                        <TableHead>Students</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {exams.map((exam) => (
                        <TableRow key={exam.id}>
                          <TableCell className="font-medium">{exam.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{exam.type}</Badge>
                          </TableCell>
                          <TableCell>Class {exam.class}</TableCell>
                          <TableCell>
                            {new Date(exam.startDate).toLocaleDateString()} - {new Date(exam.endDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>{exam.students}</TableCell>
                          <TableCell>
                            <Badge className={exam.status === "Ongoing" ? "bg-green-500" : "bg-blue-500"}>
                              {exam.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Time Table - Mid Term Examination (Class 12)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Room</TableHead>
                        <TableHead>Invigilators</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {schedule.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                          <TableCell className="font-medium">{item.subject}</TableCell>
                          <TableCell>{item.time}</TableCell>
                          <TableCell>{item.room}</TableCell>
                          <TableCell>{item.invigilators}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Hall Ticket Tab */}
            <TabsContent value="hallticket" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hall Ticket Generation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Select Exam</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose exam" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mid-term">Mid Term Examination</SelectItem>
                          <SelectItem value="final">Final Examination</SelectItem>
                          <SelectItem value="unit-test">Unit Test 2</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Select Class</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12">Class 12</SelectItem>
                          <SelectItem value="11">Class 11</SelectItem>
                          <SelectItem value="10">Class 10</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={() => setHallTicketOpen(true)}>
                      <Printer className="h-4 w-4 mr-2" />
                      Generate & Print All
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDFs
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Seating Tab */}
            <TabsContent value="seating" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Seating Arrangement</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Exam</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose exam" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mid-term">Mid Term Examination</SelectItem>
                          <SelectItem value="final">Final Examination</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Students per Room</Label>
                      <Input type="number" placeholder="30" defaultValue="30" />
                    </div>
                    <div>
                      <Label>Arrangement Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="alternate">Alternate Roll Numbers</SelectItem>
                          <SelectItem value="mixed">Mixed Classes</SelectItem>
                          <SelectItem value="sequential">Sequential</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={() => setSeatingOpen(true)}>
                      <ClipboardList className="h-4 w-4 mr-2" />
                      Generate Seating Plan
                    </Button>
                    <Button variant="outline">
                      <Printer className="h-4 w-4 mr-2" />
                      Print Seating Charts
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Results Tab */}
            <TabsContent value="results" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Exam Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">
                    <Award className="h-16 w-16 mx-auto mb-4 opacity-20" />
                    <p>Results will be available after exam completion</p>
                    <Button className="mt-4" variant="outline">
                      Go to Results Management
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Create Exam Dialog */}
          <Dialog open={createExamOpen} onOpenChange={setCreateExamOpen}>
            <DialogContent className="max-w-2xl" aria-describedby="create-exam-description">
              <DialogHeader>
                <DialogTitle>Create New Exam</DialogTitle>
                <DialogDescription id="create-exam-description">
                  Schedule a new examination for students
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="name">Exam Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Mid Term Examination"
                    value={examFormData.name}
                    onChange={(e) => setExamFormData({ ...examFormData, name: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="type">Exam Type *</Label>
                  <Select value={examFormData.type} onValueChange={(value) => setExamFormData({ ...examFormData, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unit-test">Unit Test</SelectItem>
                      <SelectItem value="mid-term">Mid Term</SelectItem>
                      <SelectItem value="final">Final Examination</SelectItem>
                      <SelectItem value="pre-board">Pre Board</SelectItem>
                      <SelectItem value="board">Board Examination</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="class">Class *</Label>
                  <Select value={examFormData.class} onValueChange={(value) => setExamFormData({ ...examFormData, class: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">Class 12</SelectItem>
                      <SelectItem value="11">Class 11</SelectItem>
                      <SelectItem value="10">Class 10</SelectItem>
                      <SelectItem value="9">Class 9</SelectItem>
                      <SelectItem value="8">Class 8</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="startDate">Start Date *</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={examFormData.startDate}
                    onChange={(e) => setExamFormData({ ...examFormData, startDate: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="endDate">End Date *</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={examFormData.endDate}
                    onChange={(e) => setExamFormData({ ...examFormData, endDate: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="totalMarks">Total Marks</Label>
                  <Input
                    id="totalMarks"
                    type="number"
                    placeholder="100"
                    value={examFormData.totalMarks}
                    onChange={(e) => setExamFormData({ ...examFormData, totalMarks: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="passingMarks">Passing Marks</Label>
                  <Input
                    id="passingMarks"
                    type="number"
                    placeholder="33"
                    value={examFormData.passingMarks}
                    onChange={(e) => setExamFormData({ ...examFormData, passingMarks: e.target.value })}
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateExamOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createExam}>
                  Create Exam
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Hall Ticket Confirmation */}
          <Dialog open={hallTicketOpen} onOpenChange={setHallTicketOpen}>
            <DialogContent aria-describedby="hallticket-description">
              <DialogHeader>
                <DialogTitle>Generate Hall Tickets</DialogTitle>
                <DialogDescription id="hallticket-description">
                  This will generate hall tickets for all eligible students
                </DialogDescription>
              </DialogHeader>

              <div className="bg-muted p-4 rounded-lg">
                <div className="text-sm space-y-1">
                  <div>• Total students: 250</div>
                  <div>• Exam: Mid Term Examination</div>
                  <div>• Class: 12</div>
                  <div>• Format: PDF with QR code</div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setHallTicketOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={generateHallTickets}>
                  Generate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Seating Confirmation */}
          <Dialog open={seatingOpen} onOpenChange={setSeatingOpen}>
            <DialogContent aria-describedby="seating-description">
              <DialogHeader>
                <DialogTitle>Generate Seating Plan</DialogTitle>
                <DialogDescription id="seating-description">
                  Automatically arrange students in examination halls
                </DialogDescription>
              </DialogHeader>

              <div className="bg-muted p-4 rounded-lg">
                <div className="text-sm space-y-1">
                  <div>• Total students: 250</div>
                  <div>• Students per room: 30</div>
                  <div>• Required rooms: 9</div>
                  <div>• Arrangement: Alternate roll numbers</div>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSeatingOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={generateSeating}>
                  Generate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}