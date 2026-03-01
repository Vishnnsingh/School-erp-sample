import { toast } from "sonner";
import { motion } from "motion/react";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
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
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
  Calendar,
  Clock,
  Plus,
  Edit,
  Download,
  Upload,
  Wand2,
  AlertCircle,
  CheckCircle,
  Users,
  BookOpen,
  MapPin,
  Shuffle,
} from "lucide-react";

interface Period {
  id: string;
  day: string;
  periodNumber: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  room: string;
  classId: string;
  className: string;
}

interface ConflictAlert {
  id: string;
  type: "teacher" | "room" | "class";
  message: string;
  severity: "warning" | "error";
  affectedPeriods: string[];
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const periods = [
  { number: 1, startTime: "08:00", endTime: "08:45" },
  { number: 2, startTime: "08:45", endTime: "09:30" },
  { number: 3, startTime: "09:30", endTime: "10:15" },
  { number: 4, startTime: "10:30", endTime: "11:15" },
  { number: 5, startTime: "11:15", endTime: "12:00" },
  { number: 6, startTime: "12:00", endTime: "12:45" },
  { number: 7, startTime: "13:30", endTime: "14:15" },
  { number: 8, startTime: "14:15", endTime: "15:00" },
];

const mockTimetable: Period[] = [
  {
    id: "1",
    day: "Monday",
    periodNumber: 1,
    startTime: "08:00",
    endTime: "08:45",
    subject: "Mathematics",
    teacher: "Mrs. Sharma",
    room: "Room 101",
    classId: "10A",
    className: "Class 10-A",
  },
  {
    id: "2",
    day: "Monday",
    periodNumber: 2,
    startTime: "08:45",
    endTime: "09:30",
    subject: "English",
    teacher: "Mr. Kumar",
    room: "Room 102",
    classId: "10A",
    className: "Class 10-A",
  },
  {
    id: "3",
    day: "Monday",
    periodNumber: 3,
    startTime: "09:30",
    endTime: "10:15",
    subject: "Physics",
    teacher: "Dr. Patel",
    room: "Lab 1",
    classId: "10A",
    className: "Class 10-A",
  },
];

const mockConflicts: ConflictAlert[] = [
  {
    id: "1",
    type: "teacher",
    message: "Mrs. Sharma is assigned to multiple classes at the same time",
    severity: "error",
    affectedPeriods: ["1", "2"],
  },
  {
    id: "2",
    type: "room",
    message: "Room 101 is double-booked for Period 3",
    severity: "warning",
    affectedPeriods: ["3"],
  },
];

export default function Timetable() {
  const { isLoading, error, hasPermission } = useModuleStates();
  const [activeTab, setActiveTab] = useState("view");
  const [addPeriodOpen, setAddPeriodOpen] = useState(false);
  const [autoGenerateOpen, setAutoGenerateOpen] = useState(false);

  const [newPeriod, setNewPeriod] = useState({
    day: "Monday",
    periodNumber: 1,
    subject: "",
    teacher: "",
    room: "",
  });

  const classes = ["Class 10-A", "Class 10-B", "Class 9-A", "Class 9-B"];
  const subjects = ["Mathematics", "English", "Physics", "Chemistry", "Biology", "History"];
  const teachers = ["Mrs. Sharma", "Mr. Kumar", "Dr. Patel", "Ms. Reddy", "Mr. Singh"];
  const rooms = ["Room 101", "Room 102", "Lab 1", "Lab 2", "Auditorium"];

  const getClassTimetable = (classId: string) => {
    return mockTimetable.filter((period) => period.classId === classId);
  };

  const handleAddPeriod = () => {
    if (!newPeriod.subject || !newPeriod.teacher) {
      toast.error("Please fill all required fields");
      return;
    }

    const period: Period = {
      id: Date.now().toString(),
      ...newPeriod,
      startTime: periods.find((p) => p.number === newPeriod.periodNumber)?.startTime || "",
      endTime: periods.find((p) => p.number === newPeriod.periodNumber)?.endTime || "",
      classId: "10A",
      className: classes.find((c) => c.includes("10A")) || "",
    };

    toast.success("Period added successfully");
  };

  const handleAutoGenerate = () => {
    toast.success("Auto-generating timetable using AI...");
    setAutoGenerateOpen(false);
    // In real implementation, this would call AI algorithm
  };

  const handleExportTimetable = () => {
    toast.success("Timetable exported successfully");
  };

  const getConflictBadge = (severity: string) => {
    switch (severity) {
      case "error":
        return (
          <Badge className="bg-red-100 text-red-700">
            <AlertCircle className="h-3 w-3 mr-1" />
            Error
          </Badge>
        );
      case "warning":
        return (
          <Badge className="bg-orange-100 text-orange-700">
            <AlertCircle className="h-3 w-3 mr-1" />
            Warning
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Timetable Management</h1>
                  <p className="text-muted-foreground">
                    Manage class schedules and period allocations
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" onClick={handleExportTimetable}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" onClick={() => setAutoGenerateOpen(true)}>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Auto Generate
                </Button>
                <Button onClick={() => setAddPeriodOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Period
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Classes</p>
                    <p className="text-2xl font-bold">{classes.length}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Periods/Day</p>
                    <p className="text-2xl font-bold">{periods.length}</p>
                  </div>
                  <Clock className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Subjects</p>
                    <p className="text-2xl font-bold">{subjects.length}</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Conflicts</p>
                    <p className="text-2xl font-bold text-red-600">{mockConflicts.length}</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Class Selector */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium">Select Class:</label>
                <Select value="10A" onValueChange={() => {}}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls} value={cls.split(" ")[1]}>
                        {cls}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Main Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="view">Timetable View</TabsTrigger>
              <TabsTrigger value="conflicts">Conflicts ({mockConflicts.length})</TabsTrigger>
              <TabsTrigger value="substitute">Substitute Management</TabsTrigger>
            </TabsList>

            {/* Timetable View Tab */}
            <TabsContent value="view">
              <Card>
                <CardHeader>
                  <CardTitle>
                    Weekly Timetable - {classes.find((c) => c.includes("10A"))}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Period</TableHead>
                          <TableHead className="w-[120px]">Time</TableHead>
                          {days.map((day) => (
                            <TableHead key={day} className="text-center">
                              {day}
                            </TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {periods.map((period) => (
                          <TableRow key={period.number}>
                            <TableCell className="font-medium">
                              Period {period.number}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {period.startTime} - {period.endTime}
                            </TableCell>
                            {days.map((day) => {
                              const periodData = getClassTimetable("10A").find(
                                (p) => p.day === day && p.periodNumber === period.number
                              );

                              return (
                                <TableCell key={`${day}-${period.number}`} className="p-2">
                                  {periodData ? (
                                    <div className="border rounded-lg p-3 bg-gradient-to-br from-primary/5 to-primary/10 hover:shadow-md transition-shadow cursor-pointer">
                                      <p className="font-semibold text-sm">
                                        {periodData.subject}
                                      </p>
                                      <p className="text-xs text-muted-foreground mt-1">
                                        {periodData.teacher}
                                      </p>
                                      <div className="flex items-center gap-1 mt-1">
                                        <MapPin className="h-3 w-3 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground">
                                          {periodData.room}
                                        </span>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="border-2 border-dashed rounded-lg p-3 h-full flex items-center justify-center text-muted-foreground hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
                                      <Plus className="h-4 w-4" />
                                    </div>
                                  )}
                                </TableCell>
                              );
                            })}
                          </TableRow>
                        ))}
                        <TableRow>
                          <TableCell className="font-medium">Break</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            10:15 - 10:30
                          </TableCell>
                          <TableCell colSpan={6} className="text-center bg-muted">
                            <Badge variant="secondary">Break Time (15 min)</Badge>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Lunch</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            12:45 - 13:30
                          </TableCell>
                          <TableCell colSpan={6} className="text-center bg-muted">
                            <Badge variant="secondary">Lunch Break (45 min)</Badge>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Conflicts Tab */}
            <TabsContent value="conflicts">
              <Card>
                <CardHeader>
                  <CardTitle>Schedule Conflicts</CardTitle>
                </CardHeader>
                <CardContent>
                  {mockConflicts.length === 0 ? (
                    <div className="text-center py-12">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No Conflicts Found</h3>
                      <p className="text-sm text-muted-foreground">
                        All periods are properly scheduled without conflicts
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {mockConflicts.map((conflict) => (
                        <div
                          key={conflict.id}
                          className={`p-4 rounded-lg border-2 ${
                            conflict.severity === "error"
                              ? "bg-red-50 border-red-200"
                              : "bg-orange-50 border-orange-200"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {getConflictBadge(conflict.severity)}
                                <Badge variant="outline">{conflict.type}</Badge>
                              </div>
                              <p className="font-medium mb-2">{conflict.message}</p>
                              <p className="text-sm text-muted-foreground">
                                Affected periods: {conflict.affectedPeriods.length}
                              </p>
                            </div>
                            <Button size="sm">
                              <Edit className="h-4 w-4 mr-2" />
                              Resolve
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Substitute Management Tab */}
            <TabsContent value="substitute">
              <Card>
                <CardHeader>
                  <CardTitle>Substitute Teacher Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Shuffle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Substitutions Required</h3>
                    <p className="text-sm text-muted-foreground">
                      All teachers are available for their assigned periods
                    </p>
                    <Button className="mt-4">
                      <Plus className="h-4 w-4 mr-2" />
                      Request Substitute
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Add Period Dialog */}
          <Dialog open={addPeriodOpen} onOpenChange={setAddPeriodOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Period</DialogTitle>
                <DialogDescription>
                  Add a new period to the timetable for {classes.find((c) => c.includes("10A"))}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Day *</label>
                  <Select
                    value={newPeriod.day}
                    onValueChange={(value) => setNewPeriod({ ...newPeriod, day: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map((day) => (
                        <SelectItem key={day} value={day}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Period Number *</label>
                  <Select
                    value={newPeriod.periodNumber.toString()}
                    onValueChange={(value) =>
                      setNewPeriod({ ...newPeriod, periodNumber: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {periods.map((period) => (
                        <SelectItem key={period.number} value={period.number.toString()}>
                          Period {period.number} ({period.startTime} - {period.endTime})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Subject *</label>
                  <Select
                    value={newPeriod.subject}
                    onValueChange={(value) => setNewPeriod({ ...newPeriod, subject: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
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
                <div>
                  <label className="text-sm font-medium mb-2 block">Teacher *</label>
                  <Select
                    value={newPeriod.teacher}
                    onValueChange={(value) => setNewPeriod({ ...newPeriod, teacher: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select teacher" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachers.map((teacher) => (
                        <SelectItem key={teacher} value={teacher}>
                          {teacher}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Room</label>
                  <Select
                    value={newPeriod.room}
                    onValueChange={(value) => setNewPeriod({ ...newPeriod, room: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select room" />
                    </SelectTrigger>
                    <SelectContent>
                      {rooms.map((room) => (
                        <SelectItem key={room} value={room}>
                          {room}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddPeriodOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddPeriod}>Add Period</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Auto Generate Dialog */}
          <Dialog open={autoGenerateOpen} onOpenChange={setAutoGenerateOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Auto Generate Timetable</DialogTitle>
                <DialogDescription>
                  Use AI to automatically generate an optimized timetable
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900 font-medium mb-2">
                    🤖 AI-Powered Scheduling
                  </p>
                  <p className="text-sm text-blue-700">
                    Our AI will automatically assign periods considering:
                  </p>
                  <ul className="text-sm text-blue-700 list-disc list-inside mt-2 space-y-1">
                    <li>Teacher availability and workload</li>
                    <li>Room availability and capacity</li>
                    <li>Subject distribution throughout the week</li>
                    <li>Break times and optimal learning periods</li>
                    <li>Conflict avoidance</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <p className="text-sm text-orange-900 font-medium mb-1">
                    ⚠️ Warning
                  </p>
                  <p className="text-sm text-orange-700">
                    This will replace the existing timetable. Make sure to export the current
                    timetable before proceeding.
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAutoGenerateOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAutoGenerate}>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate Timetable
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </ModuleWrapper>
  );
}