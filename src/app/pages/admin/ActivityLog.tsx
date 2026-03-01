import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function ActivityLog() {
  const { isLoading, error, hasPermission } = useModuleStates();

  const [logs, setLogs] = useState(mockActivityLogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModule, setFilterModule] = useState("all");
  const [filterAction, setFilterAction] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDateRange, setFilterDateRange] = useState("today");
  const [selectedLog, setSelectedLog] = useState<ActivityLogEntry | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const modules = [
    "All",
    "Student Management",
    "Attendance",
    "Fee Management",
    "Exam Management",
    "Result Management",
    "Authentication",
    "System Settings",
    "Result Portal",
  ];

  const actions = ["All", "Create", "Update", "Delete", "View", "Login", "Logout", "Export", "Config"];
  const statuses = ["All", "Success", "Failed", "Warning"];
  const dateRanges = ["Today", "Yesterday", "Last 7 Days", "Last 30 Days", "Custom"];

  const getActionIcon = (actionType: string) => {
    switch (actionType) {
      case "create":
        return <Plus className="h-4 w-4" />;
      case "update":
        return <Edit className="h-4 w-4" />;
      case "delete":
        return <Trash2 className="h-4 w-4" />;
      case "view":
        return <Eye className="h-4 w-4" />;
      case "login":
        return <User className="h-4 w-4" />;
      case "logout":
        return <User className="h-4 w-4" />;
      case "export":
        return <Download className="h-4 w-4" />;
      case "config":
        return <Settings className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Success
          </Badge>
        );
      case "failed":
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            <XCircle className="h-3 w-3 mr-1" />
            Failed
          </Badge>
        );
      case "warning":
        return (
          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Warning
          </Badge>
        );
      default:
        return null;
    }
  };

  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      "Super Admin": "bg-purple-100 text-purple-700",
      "Principal": "bg-blue-100 text-blue-700",
      "Class Teacher": "bg-green-100 text-green-700",
      "Subject Teacher": "bg-cyan-100 text-cyan-700",
      "Accountant": "bg-orange-100 text-orange-700",
      "Parent": "bg-pink-100 text-pink-700",
      "Unknown": "bg-gray-100 text-gray-700",
    };
    return (
      <Badge variant="secondary" className={colors[role] || "bg-gray-100 text-gray-700"}>
        {role}
      </Badge>
    );
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      searchQuery === "" ||
      log.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery);

    const matchesModule = filterModule === "all" || filterModule === "All" || log.module === filterModule;
    const matchesAction = filterAction === "all" || filterAction === "All" || log.actionType === filterAction.toLowerCase();
    const matchesStatus = filterStatus === "all" || filterStatus === "All" || log.status === filterStatus.toLowerCase();

    return matchesSearch && matchesModule && matchesAction && matchesStatus;
  });

  const exportLogs = () => {
    toast.success("Activity logs exported successfully!");
    // In real implementation, this would generate CSV/PDF
  };

  const openDetails = (log: ActivityLogEntry) => {
    setSelectedLog(log);
    setDetailsOpen(true);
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
                    <Activity className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">Activity & Audit Log</h1>
                    <p className="text-muted-foreground">
                      Track all system activities and user actions
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {filteredLogs.length} Entries
                  </Badge>
                  <Button onClick={exportLogs}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Logs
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
                      <p className="text-sm text-muted-foreground mb-1">Total Activities</p>
                      <p className="text-2xl font-bold">{logs.length}</p>
                    </div>
                    <Activity className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Successful</p>
                      <p className="text-2xl font-bold text-green-600">
                        {logs.filter((l) => l.status === "success").length}
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Failed</p>
                      <p className="text-2xl font-bold text-red-600">
                        {logs.filter((l) => l.status === "failed").length}
                      </p>
                    </div>
                    <XCircle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Warnings</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {logs.filter((l) => l.status === "warning").length}
                      </p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search logs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterModule} onValueChange={setFilterModule}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by module" />
                    </SelectTrigger>
                    <SelectContent>
                      {modules.map((module) => (
                        <SelectItem key={module} value={module}>
                          {module}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterAction} onValueChange={setFilterAction}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by action" />
                    </SelectTrigger>
                    <SelectContent>
                      {actions.map((action) => (
                        <SelectItem key={action} value={action}>
                          {action}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterDateRange} onValueChange={setFilterDateRange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Date range" />
                    </SelectTrigger>
                    <SelectContent>
                      {dateRanges.map((range) => (
                        <SelectItem key={range} value={range}>
                          {range}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Activity Log Table */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
              </CardHeader>
              <CardContent>
                {filteredLogs.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No activity logs found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your filters or check back later
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Timestamp</TableHead>
                          <TableHead>User</TableHead>
                          <TableHead>Action</TableHead>
                          <TableHead>Module</TableHead>
                          <TableHead>Details</TableHead>
                          <TableHead>IP Address</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredLogs.map((log) => (
                          <TableRow key={log.id} className="hover:bg-muted/50">
                            <TableCell className="whitespace-nowrap">
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                {formatTimestamp(log.timestamp)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium text-sm">{log.user.name}</p>
                                {getRoleBadge(log.user.role)}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {getActionIcon(log.actionType)}
                                <span className="text-sm">{log.action}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{log.module}</Badge>
                            </TableCell>
                            <TableCell className="max-w-xs">
                              <p className="text-sm truncate">{log.details}</p>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-3 w-3 text-muted-foreground" />
                                {log.ipAddress}
                              </div>
                            </TableCell>
                            <TableCell>{getStatusBadge(log.status)}</TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openDetails(log)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Details Dialog */}
            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
              <DialogContent className="max-w-3xl">
                {selectedLog && (
                  <>
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        {getActionIcon(selectedLog.actionType)}
                        Activity Details
                      </DialogTitle>
                      <DialogDescription>
                        Complete information about this activity
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                            Timestamp
                          </h4>
                          <p className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {formatTimestamp(selectedLog.timestamp)}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                            Status
                          </h4>
                          {getStatusBadge(selectedLog.status)}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                          User Information
                        </h4>
                        <div className="bg-muted p-4 rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Name:</span>
                            <span className="font-medium">{selectedLog.user.name}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Role:</span>
                            {getRoleBadge(selectedLog.user.role)}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">User ID:</span>
                            <span className="font-mono text-sm">{selectedLog.user.id}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                          Action Details
                        </h4>
                        <div className="bg-muted p-4 rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Action:</span>
                            <span className="font-medium">{selectedLog.action}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Module:</span>
                            <Badge variant="outline">{selectedLog.module}</Badge>
                          </div>
                          <div>
                            <span className="text-sm block mb-1">Description:</span>
                            <p className="text-sm bg-background p-2 rounded">
                              {selectedLog.details}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                          Network Information
                        </h4>
                        <div className="bg-muted p-4 rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">IP Address:</span>
                            <span className="font-mono text-sm">{selectedLog.ipAddress}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Location:</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {selectedLog.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      {selectedLog.metadata && (
                        <div>
                          <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                            Additional Metadata
                          </h4>
                          <div className="bg-muted p-4 rounded-lg">
                            <pre className="text-xs overflow-x-auto">
                              {JSON.stringify(selectedLog.metadata, null, 2)}
                            </pre>
                          </div>
                        </div>
                      )}
                    </div>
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