import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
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
import { Checkbox } from "../../components/ui/checkbox";
import {
  Mail,
  MessageSquare,
  Send,
  Users,
  FileText,
  Calendar,
  Bell,
  Check,
  Clock,
  XCircle,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Download,
  Shield,
  Loader2,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

interface Message {
  id: string;
  type: "SMS" | "Email" | "Notification";
  subject: string;
  content: string;
  recipients: string;
  recipientCount: number;
  status: "Delivered" | "Scheduled" | "Failed" | "Draft";
  sentAt?: string;
  scheduledFor?: string;
  deliveryRate: number;
  createdBy: string;
}

interface MessageTemplate {
  id: string;
  name: string;
  type: "SMS" | "Email" | "Notification";
  subject?: string;
  content: string;
  variables: string[];
  category: string;
  usage: number;
}

const mockMessages: Message[] = [
  {
    id: "1",
    type: "SMS",
    subject: "Exam Schedule Released",
    content: "Dear Parent, The exam schedule for Class 12 has been released. Please check the portal.",
    recipients: "All Parents - Class 12",
    recipientCount: 250,
    status: "Delivered",
    sentAt: "2026-02-28 10:30 AM",
    deliveryRate: 98,
    createdBy: "Admin",
  },
  {
    id: "2",
    type: "Email",
    subject: "Parent-Teacher Meeting Notice",
    content: "We invite you to attend the Parent-Teacher meeting on March 5th.",
    recipients: "All Parents",
    recipientCount: 2500,
    status: "Delivered",
    sentAt: "2026-02-27 02:15 PM",
    deliveryRate: 95,
    createdBy: "Principal",
  },
  {
    id: "3",
    type: "Notification",
    subject: "Fee Payment Reminder",
    content: "This is a reminder to pay pending fees before the deadline.",
    recipients: "Pending Fee Students",
    recipientCount: 180,
    status: "Scheduled",
    scheduledFor: "2026-03-01 09:00 AM",
    deliveryRate: 0,
    createdBy: "Accounts",
  },
];

const mockTemplates: MessageTemplate[] = [
  {
    id: "1",
    name: "Absence Alert",
    type: "SMS",
    content: "Dear {parent_name}, Your child {student_name} was absent today ({date}). Please contact school if needed.",
    variables: ["parent_name", "student_name", "date"],
    category: "Attendance",
    usage: 450,
  },
  {
    id: "2",
    name: "Fee Reminder",
    type: "Email",
    subject: "Fee Payment Reminder - {month}",
    content: "Dear {parent_name}, This is to remind you about the pending fee of Rs.{amount} for {student_name}. Please pay before {due_date}.",
    variables: ["parent_name", "student_name", "amount", "month", "due_date"],
    category: "Finance",
    usage: 320,
  },
];

export default function CommunicationComplete() {
  const [messages, setMessages] = useState(mockMessages);
  const [templates, setTemplates] = useState(mockTemplates);
  
  // States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(true);
  
  const [activeTab, setActiveTab] = useState("messages");
  const [searchQuery, setSearchQuery] = useState("");
  const [composeOpen, setComposeOpen] = useState(false);
  const [templateOpen, setTemplateOpen] = useState(false);

  const [newMessage, setNewMessage] = useState({
    type: "SMS" as const,
    recipients: "",
    subject: "",
    content: "",
    schedule: false,
    scheduleDate: "",
    scheduleTime: "",
  });

  const [newTemplate, setNewTemplate] = useState({
    name: "",
    type: "SMS" as const,
    subject: "",
    content: "",
    category: "",
  });

  // Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading communication data...</p>
        </div>
      </div>
    );
  }

  // Permission Denied
  if (!hasPermission) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <Shield className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
          <p className="text-sm text-muted-foreground mb-4">
            You don't have permission to manage communications.
          </p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Error Loading Data</h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  const filteredMessages = messages.filter(
    (msg) =>
      searchQuery === "" ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.recipients.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Delivered":
        return <Badge className="bg-green-100 text-green-700">Delivered</Badge>;
      case "Scheduled":
        return <Badge className="bg-blue-100 text-blue-700">Scheduled</Badge>;
      case "Failed":
        return <Badge className="bg-red-100 text-red-700">Failed</Badge>;
      case "Draft":
        return <Badge className="bg-gray-100 text-gray-700">Draft</Badge>;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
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

  const handleSendMessage = () => {
    if (!newMessage.content || !newMessage.recipients) {
      toast.error("Please fill all required fields");
      return;
    }
    
    const message: Message = {
      id: Date.now().toString(),
      ...newMessage,
      recipientCount: 0,
      status: newMessage.schedule ? "Scheduled" : "Delivered",
      deliveryRate: newMessage.schedule ? 0 : 100,
      createdBy: "Admin",
      sentAt: newMessage.schedule ? undefined : new Date().toLocaleString(),
      scheduledFor: newMessage.schedule
        ? `${newMessage.scheduleDate} ${newMessage.scheduleTime}`
        : undefined,
    };

    setMessages([message, ...messages]);
    setComposeOpen(false);
    setNewMessage({
      type: "SMS",
      recipients: "",
      subject: "",
      content: "",
      schedule: false,
      scheduleDate: "",
      scheduleTime: "",
    });
    toast.success(
      newMessage.schedule ? "Message scheduled successfully" : "Message sent successfully"
    );
  };

  const handleCreateTemplate = () => {
    if (!newTemplate.name || !newTemplate.content) {
      toast.error("Please fill all required fields");
      return;
    }
    
    const variables = newTemplate.content.match(/\{([^}]+)\}/g)?.map(v => v.replace(/[{}]/g, '')) || [];
    
    setTemplates([
      ...templates,
      {
        id: Date.now().toString(),
        ...newTemplate,
        variables,
        usage: 0,
      },
    ]);
    setTemplateOpen(false);
    setNewTemplate({
      name: "",
      type: "SMS",
      subject: "",
      content: "",
      category: "",
    });
    toast.success("Template created successfully");
  };

  const totalSent = messages.filter((m) => m.status === "Delivered").length;
  const totalScheduled = messages.filter((m) => m.status === "Scheduled").length;
  const avgDeliveryRate =
    messages.reduce((sum, m) => sum + m.deliveryRate, 0) / messages.length || 0;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Communication Center</h1>
                <p className="text-muted-foreground">
                  Send messages, emails, and notifications
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => setTemplateOpen(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button variant="outline" onClick={() => toast.success("Report exported!")}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setComposeOpen(true)}>
                <Send className="h-4 w-4 mr-2" />
                Compose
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
                  <p className="text-sm text-muted-foreground mb-1">SMS Sent</p>
                  <p className="text-2xl font-bold">12,450</p>
                </div>
                <MessageSquare className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Emails Sent</p>
                  <p className="text-2xl font-bold">8,230</p>
                </div>
                <Mail className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Notifications</p>
                  <p className="text-2xl font-bold">5,680</p>
                </div>
                <Bell className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Delivery Rate</p>
                  <p className="text-2xl font-bold text-green-600">
                    {Math.round(avgDeliveryRate)}%
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Messages Tab */}
          <TabsContent value="messages">
            <Card>
              <CardHeader>
                <CardTitle>All Messages ({filteredMessages.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {filteredMessages.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Messages Found</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {searchQuery
                        ? "No messages match your search criteria"
                        : "Start communicating with parents and students"}
                    </p>
                    {!searchQuery && (
                      <Button onClick={() => setComposeOpen(true)}>
                        <Send className="h-4 w-4 mr-2" />
                        Compose Message
                      </Button>
                    )}
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Recipients</TableHead>
                        <TableHead>Count</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Delivery Rate</TableHead>
                        <TableHead>Sent/Scheduled</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredMessages.map((msg) => (
                        <TableRow key={msg.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getTypeIcon(msg.type)}
                              <Badge variant="outline">{msg.type}</Badge>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">{msg.subject}</TableCell>
                          <TableCell className="text-sm">{msg.recipients}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{msg.recipientCount}</Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(msg.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-muted rounded-full h-2">
                                <div
                                  className="bg-green-500 h-2 rounded-full"
                                  style={{ width: `${msg.deliveryRate}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium">
                                {msg.deliveryRate}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">
                            {msg.sentAt || msg.scheduledFor}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Message Templates ({templates.length})</CardTitle>
                  <Button onClick={() => setTemplateOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {templates.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Templates Created</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Create reusable message templates
                    </p>
                    <Button onClick={() => setTemplateOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Template
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {templates.map((template) => (
                      <Card key={template.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                              {getTypeIcon(template.type)}
                              <h3 className="font-semibold">{template.name}</h3>
                            </div>
                            <Badge variant="outline">{template.category}</Badge>
                          </div>
                          {template.subject && (
                            <p className="text-sm font-medium mb-2">{template.subject}</p>
                          )}
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {template.content}
                          </p>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                              Variables: {template.variables.join(", ")}
                            </span>
                            <span className="text-muted-foreground">
                              Used {template.usage} times
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-4">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit className="h-3 w-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1"
                              onClick={() => {
                                setNewMessage({
                                  ...newMessage,
                                  type: template.type,
                                  subject: template.subject || "",
                                  content: template.content,
                                });
                                setComposeOpen(true);
                              }}
                            >
                              <Send className="h-3 w-3 mr-1" />
                              Use
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Scheduled Tab */}
          <TabsContent value="scheduled">
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Messages</CardTitle>
              </CardHeader>
              <CardContent>
                {messages.filter((m) => m.status === "Scheduled").length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Scheduled Messages</h3>
                    <p className="text-sm text-muted-foreground">
                      Schedule messages to be sent later
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages
                      .filter((m) => m.status === "Scheduled")
                      .map((msg) => (
                        <Card key={msg.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                {getTypeIcon(msg.type)}
                                <div>
                                  <h4 className="font-medium">{msg.subject}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    {msg.recipients} • {msg.recipientCount} recipients
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="text-right">
                                  <p className="text-sm font-medium">{msg.scheduledFor}</p>
                                  <Badge className="bg-blue-100 text-blue-700">
                                    Scheduled
                                  </Badge>
                                </div>
                                <Button variant="ghost" size="sm">
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <TrendingUp className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <p className="text-2xl font-bold mb-2">{Math.round(avgDeliveryRate)}%</p>
                    <p className="text-sm text-muted-foreground">Average delivery rate</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Message Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">SMS</span>
                        <span className="text-sm font-semibold">45%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: "45%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Email</span>
                        <span className="text-sm font-semibold">35%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "35%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Notification</span>
                        <span className="text-sm font-semibold">20%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: "20%" }} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Compose Dialog */}
        <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Compose Message</DialogTitle>
              <DialogDescription>Send a new message to recipients</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Message Type *</Label>
                  <Select
                    value={newMessage.type}
                    onValueChange={(value: any) =>
                      setNewMessage({ ...newMessage, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SMS">SMS</SelectItem>
                      <SelectItem value="Email">Email</SelectItem>
                      <SelectItem value="Notification">Notification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Recipients *</Label>
                  <Select
                    value={newMessage.recipients}
                    onValueChange={(value) =>
                      setNewMessage({ ...newMessage, recipients: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipients" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Parents">All Parents</SelectItem>
                      <SelectItem value="All Students">All Students</SelectItem>
                      <SelectItem value="All Teachers">All Teachers</SelectItem>
                      <SelectItem value="Class 12">Class 12</SelectItem>
                      <SelectItem value="Class 11">Class 11</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {(newMessage.type === "Email" || newMessage.type === "Notification") && (
                <div>
                  <Label>Subject *</Label>
                  <Input
                    placeholder="Enter subject"
                    value={newMessage.subject}
                    onChange={(e) =>
                      setNewMessage({ ...newMessage, subject: e.target.value })
                    }
                  />
                </div>
              )}
              <div>
                <Label>Message Content *</Label>
                <Textarea
                  placeholder="Enter your message..."
                  rows={6}
                  value={newMessage.content}
                  onChange={(e) =>
                    setNewMessage({ ...newMessage, content: e.target.value })
                  }
                />
                {newMessage.type === "SMS" && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {newMessage.content.length}/160 characters
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={newMessage.schedule}
                  onCheckedChange={(checked) =>
                    setNewMessage({ ...newMessage, schedule: checked as boolean })
                  }
                />
                <Label>Schedule for later</Label>
              </div>
              {newMessage.schedule && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Schedule Date</Label>
                    <Input
                      type="date"
                      value={newMessage.scheduleDate}
                      onChange={(e) =>
                        setNewMessage({ ...newMessage, scheduleDate: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label>Schedule Time</Label>
                    <Input
                      type="time"
                      value={newMessage.scheduleTime}
                      onChange={(e) =>
                        setNewMessage({ ...newMessage, scheduleTime: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setComposeOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSendMessage}>
                <Send className="h-4 w-4 mr-2" />
                {newMessage.schedule ? "Schedule" : "Send"} Message
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Create Template Dialog */}
        <Dialog open={templateOpen} onOpenChange={setTemplateOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Message Template</DialogTitle>
              <DialogDescription>
                Create a reusable template with variables
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Template Name *</Label>
                  <Input
                    placeholder="Absence Alert"
                    value={newTemplate.name}
                    onChange={(e) =>
                      setNewTemplate({ ...newTemplate, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Type *</Label>
                  <Select
                    value={newTemplate.type}
                    onValueChange={(value: any) =>
                      setNewTemplate({ ...newTemplate, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SMS">SMS</SelectItem>
                      <SelectItem value="Email">Email</SelectItem>
                      <SelectItem value="Notification">Notification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Input
                    placeholder="Attendance, Finance, etc."
                    value={newTemplate.category}
                    onChange={(e) =>
                      setNewTemplate({ ...newTemplate, category: e.target.value })
                    }
                  />
                </div>
                {newTemplate.type === "Email" && (
                  <div>
                    <Label>Subject</Label>
                    <Input
                      placeholder="Subject with {variables}"
                      value={newTemplate.subject}
                      onChange={(e) =>
                        setNewTemplate({ ...newTemplate, subject: e.target.value })
                      }
                    />
                  </div>
                )}
              </div>
              <div>
                <Label>Template Content *</Label>
                <Textarea
                  placeholder="Dear {parent_name}, Your child {student_name}..."
                  rows={6}
                  value={newTemplate.content}
                  onChange={(e) =>
                    setNewTemplate({ ...newTemplate, content: e.target.value })
                  }
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Use {"{variable_name}"} for dynamic content
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setTemplateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateTemplate}>Create Template</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
