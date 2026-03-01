import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Notifications() {
  const { isLoading, error, hasPermission } = useModuleStates();

  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const categories = ["All", "Finance", "Academics", "Admissions", "Events", "Attendance", "Results", "System", "Staff"];
  const priorities = ["All", "Low", "Medium", "High"];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5" />;
      case "success":
        return <CheckCircle className="h-5 w-5" />;
      case "warning":
        return <AlertCircle className="h-5 w-5" />;
      case "error":
        return <XCircle className="h-5 w-5" />;
      case "payment":
        return <IndianRupee className="h-5 w-5" />;
      case "exam":
        return <BookOpen className="h-5 w-5" />;
      case "event":
        return <Calendar className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "info":
        return "bg-blue-100 text-blue-600 dark:bg-blue-950";
      case "success":
        return "bg-green-100 text-green-600 dark:bg-green-950";
      case "warning":
        return "bg-orange-100 text-orange-600 dark:bg-orange-950";
      case "error":
        return "bg-red-100 text-red-600 dark:bg-red-950";
      case "payment":
        return "bg-purple-100 text-purple-600 dark:bg-purple-950";
      case "exam":
        return "bg-cyan-100 text-cyan-600 dark:bg-cyan-950";
      case "event":
        return "bg-pink-100 text-pink-600 dark:bg-pink-950";
      default:
        return "bg-gray-100 text-gray-600 dark:bg-gray-900";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>;
      case "medium":
        return <Badge variant="secondary">Medium</Badge>;
      case "low":
        return <Badge variant="outline">Low</Badge>;
      default:
        return null;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const filteredNotifications = notifications.filter((notification) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "unread" && !notification.read) ||
      (activeTab === "actionable" && notification.actionable) ||
      (activeTab === "archived" && notification.read);

    const matchesSearch =
      searchQuery === "" ||
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = filterCategory === "all" || filterCategory === "All" || notification.category === filterCategory;

    const matchesPriority = filterPriority === "all" || filterPriority === "All" || notification.priority === filterPriority.toLowerCase();

    return matchesTab && matchesSearch && matchesCategory && matchesPriority;
  });

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    toast.success("Notification marked as read");
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    toast.success("Notification deleted");
  };

  const openDetails = (notification: Notification) => {
    setSelectedNotification(notification);
    setDetailsOpen(true);
    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="min-h-screen bg-background p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Bell className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">Notifications Center</h1>
                    <p className="text-muted-foreground">
                      Manage all your system notifications
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {unreadCount} Unread
                  </Badge>
                  <Button onClick={markAllAsRead} disabled={unreadCount === 0}>
                    <CheckCheck className="h-4 w-4 mr-2" />
                    Mark All Read
                  </Button>
                </div>
              </div>
            </div>

            {/* Filters */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search notifications..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterPriority} onValueChange={setFilterPriority}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by priority" />
                    </SelectTrigger>
                    <SelectContent>
                      {priorities.map((priority) => (
                        <SelectItem key={priority} value={priority}>
                          {priority}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setFilterCategory("all");
                      setFilterPriority("all");
                    }}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Clear Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
                <TabsTrigger value="unread">
                  Unread ({unreadCount})
                </TabsTrigger>
                <TabsTrigger value="actionable">
                  Actionable ({notifications.filter((n) => n.actionable).length})
                </TabsTrigger>
                <TabsTrigger value="archived">
                  Archived ({notifications.filter((n) => n.read).length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab}>
                {filteredNotifications.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No notifications found</h3>
                      <p className="text-sm text-muted-foreground">
                        {searchQuery || filterCategory !== "all" || filterPriority !== "all"
                          ? "Try adjusting your filters"
                          : "You're all caught up!"}
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    <AnimatePresence>
                      {filteredNotifications.map((notification) => (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          whileHover={{ scale: 1.01 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Card
                            className={`cursor-pointer hover:shadow-lg transition-shadow ${
                              !notification.read ? "border-primary border-2" : ""
                            }`}
                            onClick={() => openDetails(notification)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start gap-4">
                                <div
                                  className={`p-3 rounded-lg ${getTypeColor(
                                    notification.type
                                  )}`}
                                >
                                  {getTypeIcon(notification.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2 mb-1">
                                    <div className="flex items-center gap-2">
                                      <h3 className="font-semibold text-base">
                                        {notification.title}
                                      </h3>
                                      {!notification.read && (
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {getPriorityBadge(notification.priority)}
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          deleteNotification(notification.id);
                                        }}
                                      >
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                      </Button>
                                    </div>
                                  </div>
                                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                    {notification.message}
                                  </p>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                      <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        <span>{formatTimestamp(notification.timestamp)}</span>
                                      </div>
                                      <Badge variant="outline" className="text-xs">
                                        {notification.category}
                                      </Badge>
                                      {notification.sender && (
                                        <span>From: {notification.sender}</span>
                                      )}
                                    </div>
                                    {notification.actionable && (
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          toast.success(`Action: ${notification.actionLabel}`);
                                        }}
                                      >
                                        {notification.actionLabel}
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            {/* Details Dialog */}
            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
              <DialogContent className="max-w-2xl">
                {selectedNotification && (
                  <>
                    <DialogHeader>
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-lg ${getTypeColor(
                            selectedNotification.type
                          )}`}
                        >
                          {getTypeIcon(selectedNotification.type)}
                        </div>
                        <div className="flex-1">
                          <DialogTitle className="text-xl">
                            {selectedNotification.title}
                          </DialogTitle>
                          <DialogDescription>
                            {formatTimestamp(selectedNotification.timestamp)} • From:{" "}
                            {selectedNotification.sender}
                          </DialogDescription>
                        </div>
                        {getPriorityBadge(selectedNotification.priority)}
                      </div>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Message</h4>
                        <p className="text-sm text-muted-foreground">
                          {selectedNotification.message}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Category</h4>
                          <Badge variant="outline">{selectedNotification.category}</Badge>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Type</h4>
                          <Badge variant="secondary">{selectedNotification.type}</Badge>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDetailsOpen(false)}>
                        Close
                      </Button>
                      {selectedNotification.actionable && (
                        <Button onClick={() => toast.success("Action completed!")}>
                          {selectedNotification.actionLabel}
                        </Button>
                      )}
                    </DialogFooter>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}