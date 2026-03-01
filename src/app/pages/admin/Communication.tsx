import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Communication() {
  const [activeTab, setActiveTab] = useState("compose");
  const [composeDialogOpen, setComposeDialogOpen] = useState(false);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const { isLoading, error, hasPermission } = useModuleStates();

  const stats = [
    { title: "SMS Sent", value: "12,450", icon: MessageSquare, color: "bg-blue-100 dark:bg-blue-900" },
    { title: "Emails Sent", value: "8,230", icon: Mail, color: "bg-green-100 dark:bg-green-900" },
    { title: "Notifications", value: "5,680", icon: Bell, color: "bg-purple-100 dark:bg-purple-900" },
    { title: "Templates", value: "45", icon: FileText, color: "bg-orange-100 dark:bg-orange-900" }
  ];

  const messages = [
    {
      id: 1,
      type: "SMS",
      subject: "Exam Schedule Released",
      recipients: "All Parents - Class 12",
      count: 250,
      status: "Delivered",
      date: "2026-02-28 10:30 AM",
      deliveryRate: 98
    },
    {
      id: 2,
      type: "Email",
      subject: "Parent-Teacher Meeting Notice",
      recipients: "All Parents",
      count: 2500,
      status: "Delivered",
      date: "2026-02-27 02:15 PM",
      deliveryRate: 95
    },
    {
      id: 3,
      type: "Notification",
      subject: "Fee Payment Reminder",
      recipients: "Pending Fee Students",
      count: 180,
      status: "Scheduled",
      date: "2026-03-01 09:00 AM",
      deliveryRate: 0
    },
    {
      id: 4,
      type: "SMS",
      subject: "Absence Alert",
      recipients: "Specific Parents",
      count: 45,
      status: "Delivered",
      date: "2026-02-28 11:00 AM",
      deliveryRate: 100
    }
  ];

  const templates = [
    {
      id: 1,
      name: "Absence Alert",
      type: "SMS",
      category: "Attendance",
      message: "Dear Parent, Your ward {student_name} was marked absent on {date}. Please contact school if this is incorrect.",
      usage: 450
    },
    {
      id: 2,
      name: "Fee Reminder",
      type: "Email",
      category: "Finance",
      message: "Dear Parent, This is to remind you that the fee for {student_name} (Roll No: {roll_no}) is pending. Amount: ₹{amount}. Please pay before {due_date}.",
      usage: 320
    },
    {
      id: 3,
      name: "Exam Schedule",
      type: "Email",
      category: "Academic",
      message: "Dear Parent, The {exam_name} schedule for Class {class} has been released. Exam starts from {start_date}. Please check the school website for details.",
      usage: 280
    },
    {
      id: 4,
      name: "Holiday Notice",
      type: "SMS",
      category: "General",
      message: "School will remain closed on {date} on account of {reason}. Regular classes will resume from {resume_date}.",
      usage: 150
    }
  ];

  const sendMessage = () => {
    if (!messageData.recipient || !messageData.message) {
      toast.error("Please fill all required fields");
      return;
    }

    if (messageData.schedule) {
      toast.success(`${messageType.toUpperCase()} scheduled for ${messageData.scheduleDate} ${messageData.scheduleTime}`);
    } else {
      toast.success(`${messageType.toUpperCase()} sent successfully!`);
    }

    setComposeDialogOpen(false);
    setMessageData({
      recipient: "",
      subject: "",
      message: "",
      schedule: false,
      scheduleDate: "",
      scheduleTime: ""
    });
  };

  const saveTemplate = () => {
    toast.success("Template saved successfully");
    setTemplateDialogOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Delivered":
        return <Badge className="bg-green-500"><Check className="h-3 w-3 mr-1" />Delivered</Badge>;
      case "Scheduled":
        return <Badge className="bg-blue-500"><Clock className="h-3 w-3 mr-1" />Scheduled</Badge>;
      case "Failed":
        return <Badge className="bg-red-500"><XCircle className="h-3 w-3 mr-1" />Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMessageTypeIcon = (type: string) => {
    switch (type) {
      case "SMS":
        return <MessageSquare className="h-4 w-4" />;
      case "Email":
        return <Mail className="h-4 w-4" />;
      case "Notification":
        return <Bell className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Communication Center</h1>
              <p className="text-muted-foreground">Send SMS, Email, and Notifications</p>
            </div>
            <Button onClick={() => setComposeDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Compose Message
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
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="compose">Compose</TabsTrigger>
              <TabsTrigger value="history">Message History</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
            </TabsList>

            {/* Compose Tab */}
            <TabsContent value="compose" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Send</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Message Type Selection */}
                  <div className="flex gap-4">
                    <button
                      onClick={() => setMessageType("sms")}
                      className={`flex-1 p-6 border-2 rounded-lg transition-all ${
                        messageType === "sms" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <MessageSquare className={`h-8 w-8 mx-auto mb-2 ${messageType === "sms" ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="font-semibold">SMS</div>
                      <div className="text-xs text-muted-foreground">Quick text message</div>
                    </button>

                    <button
                      onClick={() => setMessageType("email")}
                      className={`flex-1 p-6 border-2 rounded-lg transition-all ${
                        messageType === "email" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Mail className={`h-8 w-8 mx-auto mb-2 ${messageType === "email" ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="font-semibold">Email</div>
                      <div className="text-xs text-muted-foreground">Detailed message</div>
                    </button>

                    <button
                      onClick={() => setMessageType("notification")}
                      className={`flex-1 p-6 border-2 rounded-lg transition-all ${
                        messageType === "notification" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Bell className={`h-8 w-8 mx-auto mb-2 ${messageType === "notification" ? "text-primary" : "text-muted-foreground"}`} />
                      <div className="font-semibold">Push Notification</div>
                      <div className="text-xs text-muted-foreground">App notification</div>
                    </button>
                  </div>

                  {/* Quick Templates */}
                  <div>
                    <Label className="mb-2 block">Quick Templates</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {templates.slice(0, 4).map((template) => (
                        <Button
                          key={template.id}
                          variant="outline"
                          size="sm"
                          onClick={() => setMessageData({ ...messageData, message: template.message })}
                        >
                          {template.name}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Recipient Selection */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Recipients</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select recipients" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all-parents">All Parents</SelectItem>
                          <SelectItem value="class-12">Class 12 Parents</SelectItem>
                          <SelectItem value="pending-fees">Pending Fee Students</SelectItem>
                          <SelectItem value="low-attendance">Low Attendance Students</SelectItem>
                          <SelectItem value="all-teachers">All Teachers</SelectItem>
                          <SelectItem value="custom">Custom Selection</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {messageType === "email" && (
                      <div>
                        <Label>Subject</Label>
                        <Input placeholder="Email subject" />
                      </div>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <Label>Message</Label>
                    <Textarea
                      placeholder={`Type your ${messageType} message here...`}
                      rows={6}
                      value={messageData.message}
                      onChange={(e) => setMessageData({ ...messageData, message: e.target.value })}
                    />
                    <div className="text-xs text-muted-foreground mt-1">
                      {messageType === "sms" && `${messageData.message.length}/160 characters`}
                      {messageType !== "sms" && "Use variables: {student_name}, {roll_no}, {class}, {date}"}
                    </div>
                  </div>

                  {/* Schedule */}
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={messageData.schedule}
                      onCheckedChange={(checked) => setMessageData({ ...messageData, schedule: checked as boolean })}
                    />
                    <Label>Schedule for later</Label>
                  </div>

                  {messageData.schedule && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Date</Label>
                        <Input type="date" />
                      </div>
                      <div>
                        <Label>Time</Label>
                        <Input type="time" />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setTemplateDialogOpen(true)}>
                      <FileText className="h-4 w-4 mr-2" />
                      Save as Template
                    </Button>
                    <Button onClick={sendMessage}>
                      <Send className="h-4 w-4 mr-2" />
                      {messageData.schedule ? "Schedule Message" : "Send Now"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Message History</CardTitle>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Recipients</TableHead>
                        <TableHead>Count</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Delivery</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {messages.map((message) => (
                        <TableRow key={message.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getMessageTypeIcon(message.type)}
                              {message.type}
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{message.subject}</TableCell>
                          <TableCell>{message.recipients}</TableCell>
                          <TableCell>{message.count}</TableCell>
                          <TableCell>{getStatusBadge(message.status)}</TableCell>
                          <TableCell>
                            {message.deliveryRate > 0 && (
                              <div className="flex items-center gap-2">
                                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-green-500"
                                    style={{ width: `${message.deliveryRate}%` }}
                                  />
                                </div>
                                <span className="text-xs">{message.deliveryRate}%</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{message.date}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Templates Tab */}
            <TabsContent value="templates" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Message Templates</CardTitle>
                    <Button size="sm" onClick={() => setTemplateDialogOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      New Template
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Template Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Times Used</TableHead>
                        <TableHead>Message Preview</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {templates.map((template) => (
                        <TableRow key={template.id}>
                          <TableCell className="font-medium">{template.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{template.type}</Badge>
                          </TableCell>
                          <TableCell>{template.category}</TableCell>
                          <TableCell>{template.usage}</TableCell>
                          <TableCell className="max-w-md truncate text-sm text-muted-foreground">
                            {template.message}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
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
            </TabsContent>
          </Tabs>

          {/* Compose Dialog */}
          <Dialog open={composeDialogOpen} onOpenChange={setComposeDialogOpen}>
            <DialogContent className="max-w-2xl" aria-describedby="compose-description">
              <DialogHeader>
                <DialogTitle>Compose Message</DialogTitle>
                <DialogDescription id="compose-description">
                  Send SMS, Email, or Push Notification to selected recipients
                </DialogDescription>
              </DialogHeader>

              {/* Dialog content similar to quick send */}
              <div className="space-y-4">
                <div>
                  <Label>Message Type</Label>
                  <Select value={messageType} onValueChange={(value: any) => setMessageType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="notification">Push Notification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Recipients</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipients" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-parents">All Parents</SelectItem>
                      <SelectItem value="class-12">Class 12 Parents</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {messageType === "email" && (
                  <div>
                    <Label>Subject</Label>
                    <Input placeholder="Email subject" />
                  </div>
                )}

                <div>
                  <Label>Message</Label>
                  <Textarea
                    placeholder="Type your message here..."
                    rows={8}
                    value={messageData.message}
                    onChange={(e) => setMessageData({ ...messageData, message: e.target.value })}
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setComposeDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={sendMessage}>
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Save Template Dialog */}
          <Dialog open={templateDialogOpen} onOpenChange={setTemplateDialogOpen}>
            <DialogContent aria-describedby="template-description">
              <DialogHeader>
                <DialogTitle>Save as Template</DialogTitle>
                <DialogDescription id="template-description">
                  Save this message as a reusable template
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label>Template Name</Label>
                  <Input placeholder="e.g., Fee Reminder" />
                </div>

                <div>
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="attendance">Attendance</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setTemplateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={saveTemplate}>
                  Save Template
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}