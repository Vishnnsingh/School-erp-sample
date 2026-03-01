import { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, CheckCircle, XCircle, Clock, Award, Download } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface AttendanceCalendarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AttendanceCalendar({ open, onOpenChange }: AttendanceCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1)); // February 2026

  const attendanceData = {
    present: 22,
    absent: 0,
    leave: 0,
    total: 22,
    percentage: 100
  };

  // Mock calendar data - 1: Present, 0: Absent, 2: Leave, 3: Holiday, 4: Weekend
  const calendarDays = [
    // Feb 2026 starts on Sunday
    { day: 1, status: 4 }, // Sunday
    { day: 2, status: 1 }, { day: 3, status: 1 }, { day: 4, status: 1 }, { day: 5, status: 1 }, { day: 6, status: 1 },
    { day: 7, status: 4 }, // Saturday
    { day: 8, status: 4 }, // Sunday
    { day: 9, status: 1 }, { day: 10, status: 1 }, { day: 11, status: 1 }, { day: 12, status: 1 }, { day: 13, status: 1 },
    { day: 14, status: 4 }, // Saturday
    { day: 15, status: 4 }, // Sunday
    { day: 16, status: 1 }, { day: 17, status: 1 }, { day: 18, status: 1 }, { day: 19, status: 1 }, { day: 20, status: 1 },
    { day: 21, status: 4 }, // Saturday
    { day: 22, status: 4 }, // Sunday
    { day: 23, status: 1 }, { day: 24, status: 1 }, { day: 25, status: 1 }, { day: 26, status: 1 }, { day: 27, status: 1 },
    { day: 28, status: 4 } // Saturday
  ];

  const monthlyStats = [
    { month: "September", present: 22, absent: 1, leave: 0, total: 23, percentage: 96 },
    { month: "October", present: 24, absent: 0, leave: 0, total: 24, percentage: 100 },
    { month: "November", present: 20, absent: 2, leave: 0, total: 22, percentage: 91 },
    { month: "December", present: 21, absent: 1, leave: 0, total: 22, percentage: 95 },
    { month: "January", present: 23, absent: 1, leave: 0, total: 24, percentage: 96 },
    { month: "February", present: 22, absent: 0, leave: 0, total: 22, percentage: 100 }
  ];

  const leaveHistory = [
    { date: "2025-11-15", reason: "Medical", status: "Approved", days: 1 },
    { date: "2025-11-16", reason: "Medical", status: "Approved", days: 1 },
    { date: "2025-09-20", reason: "Family Event", status: "Approved", days: 1 }
  ];

  const getStatusColor = (status: number) => {
    switch (status) {
      case 1: return "bg-green-500 hover:bg-green-600"; // Present
      case 0: return "bg-red-500 hover:bg-red-600"; // Absent
      case 2: return "bg-yellow-500 hover:bg-yellow-600"; // Leave
      case 3: return "bg-purple-500 hover:bg-purple-600"; // Holiday
      case 4: return "bg-gray-300 dark:bg-gray-700"; // Weekend
      default: return "bg-gray-200 dark:bg-gray-800";
    }
  };

  const getStatusIcon = (status: number) => {
    switch (status) {
      case 1: return <CheckCircle className="h-4 w-4 text-white" />;
      case 0: return <XCircle className="h-4 w-4 text-white" />;
      case 2: return <Clock className="h-4 w-4 text-white" />;
      default: return null;
    }
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto" aria-describedby="attendance-description">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-primary" />
            Attendance Calendar & Analytics
          </DialogTitle>
          <DialogDescription id="attendance-description">
            Visual attendance tracking with comprehensive insights
          </DialogDescription>
        </DialogHeader>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <Card className="border-2 border-green-200 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-600">{attendanceData.present}</div>
                  <div className="text-sm text-muted-foreground">Present Days</div>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 dark:border-red-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-red-600">{attendanceData.absent}</div>
                  <div className="text-sm text-muted-foreground">Absent Days</div>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-200 dark:border-yellow-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-yellow-600">{attendanceData.leave}</div>
                  <div className="text-sm text-muted-foreground">Leave Days</div>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-primary">{attendanceData.percentage}%</div>
                  <div className="text-sm text-muted-foreground">Attendance Rate</div>
                </div>
                <Award className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="leaves">Leave Management</TabsTrigger>
          </TabsList>

          {/* Calendar Tab */}
          <TabsContent value="calendar" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">Today</Button>
                    <Button variant="outline" size="icon" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {/* Week day headers */}
                  {weekDays.map((day) => (
                    <div key={day} className="text-center font-semibold text-sm p-2">
                      {day}
                    </div>
                  ))}
                  
                  {/* Calendar days */}
                  {calendarDays.map((dayData, index) => (
                    <div
                      key={index}
                      className={`aspect-square flex items-center justify-center rounded-lg cursor-pointer transition-all ${getStatusColor(dayData.status)}`}
                    >
                      <div className="text-center">
                        <div className="text-sm font-semibold text-white">{dayData.day}</div>
                        {dayData.status <= 2 && (
                          <div className="mt-1">{getStatusIcon(dayData.status)}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="mt-6 flex flex-wrap gap-4 justify-center">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-green-500"></div>
                    <span className="text-sm">Present</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-red-500"></div>
                    <span className="text-sm">Absent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-yellow-500"></div>
                    <span className="text-sm">Leave</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-purple-500"></div>
                    <span className="text-sm">Holiday</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gray-300 dark:bg-gray-700"></div>
                    <span className="text-sm">Weekend</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {attendanceData.percentage === 100 && (
              <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="font-semibold text-green-900 dark:text-green-100">Perfect Attendance!</div>
                    <div className="text-sm text-green-800 dark:text-green-200">
                      Congratulations! Your child has maintained 100% attendance this month. Keep up the excellent work!
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Attendance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyStats.map((stat, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">{stat.month}</div>
                        <Badge className={stat.percentage >= 95 ? "bg-green-600" : stat.percentage >= 85 ? "bg-yellow-600" : "bg-red-600"}>
                          {stat.percentage}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-4 gap-4 mb-2 text-sm">
                        <div>
                          <div className="text-muted-foreground">Present</div>
                          <div className="font-semibold text-green-600">{stat.present}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Absent</div>
                          <div className="font-semibold text-red-600">{stat.absent}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Leave</div>
                          <div className="font-semibold text-yellow-600">{stat.leave}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Total</div>
                          <div className="font-semibold">{stat.total}</div>
                        </div>
                      </div>
                      <Progress value={stat.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">96.5%</div>
                    <div className="text-sm text-muted-foreground">6-Month Average</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-2">3</div>
                    <div className="text-sm text-muted-foreground">Total Absences (6 months)</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download Attendance Certificate
              </Button>
            </div>
          </TabsContent>

          {/* Leaves Tab */}
          <TabsContent value="leaves" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Leave History</CardTitle>
                  <Button>Request Leave</Button>
                </div>
              </CardHeader>
              <CardContent>
                {leaveHistory.length > 0 ? (
                  <div className="space-y-3">
                    {leaveHistory.map((leave, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-semibold">{leave.reason}</div>
                          <div className="text-sm text-muted-foreground">{new Date(leave.date).toLocaleDateString()}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{leave.days} day(s)</Badge>
                          <Badge className="bg-green-600">{leave.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No leave requests yet
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Leave Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Total Allowed</div>
                    <div className="text-3xl font-bold">10</div>
                    <div className="text-xs text-muted-foreground mt-1">days per year</div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Remaining</div>
                    <div className="text-3xl font-bold text-green-600">7</div>
                    <div className="text-xs text-muted-foreground mt-1">days available</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
