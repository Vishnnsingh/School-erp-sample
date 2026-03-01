import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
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
import {
  Bus,
  MapPin,
  Users,
  Plus,
  Edit,
  Trash2,
  Phone,
  Navigation,
  Clock,
  AlertCircle,
  CheckCircle,
  Search,
  Download,
  Eye,
  Map,
  DollarSign,
  TrendingUp,
  UserCheck,
  Fuel,
  Settings,
  Shield,
  Loader2,
  XCircle,
  Home,
  LogOut,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { useModuleStates } from "../../hooks/useModuleStates";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router";

interface Route {
  id: string;
  name: string;
  stops: number;
  students: number;
  vehicle: string;
  driver: string;
  distance: number;
  startTime: string;
  endTime: string;
  status: "active" | "inactive" | "maintenance";
}

interface Vehicle {
  id: string;
  number: string;
  model: string;
  capacity: number;
  year: number;
  gps: "active" | "inactive";
  fuel: number;
  lastService: string;
  nextService: string;
  status: "active" | "maintenance" | "inactive";
}

interface Driver {
  id: string;
  name: string;
  license: string;
  phone: string;
  experience: string;
  rating: number;
  assignedRoute: string;
  status: "active" | "leave" | "inactive";
}

interface StudentTransport {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  route: string;
  stop: string;
  pickupTime: string;
  dropTime: string;
  fee: number;
  feeStatus: "paid" | "pending" | "overdue";
}

const mockRoutes: Route[] = [
  {
    id: "1",
    name: "Route A - North Sector",
    stops: 12,
    students: 45,
    vehicle: "BUS-001",
    driver: "Rajesh Kumar",
    distance: 25,
    startTime: "07:00 AM",
    endTime: "08:30 AM",
    status: "active",
  },
  {
    id: "2",
    name: "Route B - South Block",
    stops: 10,
    students: 38,
    vehicle: "BUS-002",
    driver: "Amit Singh",
    distance: 18,
    startTime: "07:15 AM",
    endTime: "08:45 AM",
    status: "active",
  },
  {
    id: "3",
    name: "Route C - East Zone",
    stops: 15,
    students: 52,
    vehicle: "BUS-003",
    driver: "Suresh Sharma",
    distance: 30,
    startTime: "06:45 AM",
    endTime: "08:15 AM",
    status: "active",
  },
];

const mockVehicles: Vehicle[] = [
  {
    id: "1",
    number: "BUS-001",
    model: "Ashok Leyland Viking",
    capacity: 50,
    year: 2022,
    gps: "active",
    fuel: 75,
    lastService: "2026-02-15",
    nextService: "2026-03-15",
    status: "active",
  },
  {
    id: "2",
    number: "BUS-002",
    model: "Tata Starbus",
    capacity: 45,
    year: 2023,
    gps: "active",
    fuel: 60,
    lastService: "2026-02-20",
    nextService: "2026-03-20",
    status: "active",
  },
  {
    id: "3",
    number: "BUS-003",
    model: "Eicher Skyline",
    capacity: 55,
    year: 2021,
    gps: "active",
    fuel: 40,
    lastService: "2026-01-25",
    nextService: "2026-02-25",
    status: "maintenance",
  },
];

const mockDrivers: Driver[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    license: "DL-1234567890",
    phone: "+91 98765 43210",
    experience: "15 years",
    rating: 4.8,
    assignedRoute: "Route A - North Sector",
    status: "active",
  },
  {
    id: "2",
    name: "Amit Singh",
    license: "DL-9876543210",
    phone: "+91 98765 43211",
    experience: "12 years",
    rating: 4.6,
    assignedRoute: "Route B - South Block",
    status: "active",
  },
];

const mockStudentTransport: StudentTransport[] = [
  {
    id: "1",
    studentId: "STU001",
    studentName: "Aarav Sharma",
    class: "10-A",
    route: "Route A - North Sector",
    stop: "Green Park",
    pickupTime: "07:15 AM",
    dropTime: "03:30 PM",
    fee: 2000,
    feeStatus: "paid",
  },
  {
    id: "2",
    studentId: "STU002",
    studentName: "Diya Patel",
    class: "9-B",
    route: "Route A - North Sector",
    stop: "Central Market",
    pickupTime: "07:25 AM",
    dropTime: "03:40 PM",
    fee: 2000,
    feeStatus: "pending",
  },
];

export default function TransportComplete() {
  const [routes, setRoutes] = useState(mockRoutes);
  const [vehicles, setVehicles] = useState(mockVehicles);
  const [drivers, setDrivers] = useState(mockDrivers);
  const [studentTransport, setStudentTransport] = useState(mockStudentTransport);
  
  // States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(true);
  
  const [activeTab, setActiveTab] = useState("routes");
  const [searchQuery, setSearchQuery] = useState("");
  const [createRouteOpen, setCreateRouteOpen] = useState(false);
  const [createVehicleOpen, setCreateVehicleOpen] = useState(false);
  const [createDriverOpen, setCreateDriverOpen] = useState(false);
  const [trackVehicleOpen, setTrackVehicleOpen] = useState(false);

  const [newRoute, setNewRoute] = useState({
    name: "",
    stops: 0,
    distance: 0,
    startTime: "",
    endTime: "",
  });

  const { logout } = useAuth();
  const navigate = useNavigate();

  // Loading State Component
  const LoadingState = () => (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">Loading transport data...</p>
      </div>
    </div>
  );

  // Error State Component
  const ErrorState = ({ message }: { message: string }) => (
    <div className="flex items-center justify-center py-12">
      <div className="text-center max-w-md">
        <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Error Loading Data</h3>
        <p className="text-sm text-muted-foreground mb-4">{message}</p>
        <Button onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    </div>
  );

  // Permission Denied Component
  const PermissionDenied = () => (
    <div className="flex items-center justify-center py-12">
      <div className="text-center max-w-md">
        <Shield className="h-16 w-16 text-orange-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
        <p className="text-sm text-muted-foreground mb-4">
          You don't have permission to access Transport Management.
        </p>
        <Button onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    </div>
  );

  // Empty State Component
  const EmptyState = ({ type }: { type: string }) => (
    <div className="text-center py-12">
      <Bus className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
      <h3 className="text-lg font-semibold mb-2">No {type} Found</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {searchQuery
          ? `No ${type.toLowerCase()} match your search criteria`
          : `Get started by adding your first ${type.toLowerCase()}`}
      </p>
      {!searchQuery && (
        <Button
          onClick={() => {
            if (type === "Routes") setCreateRouteOpen(true);
            else if (type === "Vehicles") setCreateVehicleOpen(true);
            else if (type === "Drivers") setCreateDriverOpen(true);
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add {type}
        </Button>
      )}
    </div>
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case "maintenance":
        return <Badge className="bg-orange-100 text-orange-700">Maintenance</Badge>;
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-700">Inactive</Badge>;
      case "leave":
        return <Badge className="bg-blue-100 text-blue-700">On Leave</Badge>;
      default:
        return null;
    }
  };

  const getFeeStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-100 text-green-700">Paid</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      case "overdue":
        return <Badge className="bg-red-100 text-red-700">Overdue</Badge>;
      default:
        return null;
    }
  };

  const handleCreateRoute = () => {
    if (!newRoute.name) {
      toast.error("Please fill all required fields");
      return;
    }
    setRoutes([
      ...routes,
      {
        id: Date.now().toString(),
        ...newRoute,
        students: 0,
        vehicle: "Unassigned",
        driver: "Unassigned",
        status: "active",
      },
    ]);
    setCreateRouteOpen(false);
    setNewRoute({ name: "", stops: 0, distance: 0, startTime: "", endTime: "" });
    toast.success("Route created successfully");
  };

  // Check permission
  if (!hasPermission) {
    return <PermissionDenied />;
  }

  // Check error
  if (error) {
    return <ErrorState message={error} />;
  }

  // Check loading
  if (isLoading) {
    return <LoadingState />;
  }

  const filteredRoutes = routes.filter((route) =>
    route.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <Bus className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Transport Management</h1>
                <p className="text-muted-foreground">
                  Comprehensive transport system with routes, vehicles, and tracking
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate("/admin")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <Button variant="outline" onClick={() => navigate("/")}>
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
              <Button variant="outline" onClick={() => {
                logout();
                navigate("/");
              }}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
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
                  <p className="text-sm text-muted-foreground mb-1">Total Routes</p>
                  <p className="text-2xl font-bold">{routes.length}</p>
                </div>
                <Navigation className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Vehicles</p>
                  <p className="text-2xl font-bold">{vehicles.length}</p>
                </div>
                <Bus className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Drivers</p>
                  <p className="text-2xl font-bold">{drivers.length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Students Using</p>
                  <p className="text-2xl font-bold">{studentTransport.length}</p>
                </div>
                <Users className="h-8 w-8 text-orange-500" />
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
                placeholder="Search routes, vehicles, drivers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="routes">Routes</TabsTrigger>
            <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
            <TabsTrigger value="drivers">Drivers</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="tracking">Live Tracking</TabsTrigger>
          </TabsList>

          {/* Routes Tab */}
          <TabsContent value="routes">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Routes ({filteredRoutes.length})</CardTitle>
                  <Button onClick={() => setCreateRouteOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Route
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {filteredRoutes.length === 0 ? (
                  <EmptyState type="Routes" />
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Route Name</TableHead>
                        <TableHead>Stops</TableHead>
                        <TableHead>Students</TableHead>
                        <TableHead>Distance</TableHead>
                        <TableHead>Timing</TableHead>
                        <TableHead>Vehicle</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRoutes.map((route) => (
                        <TableRow key={route.id}>
                          <TableCell className="font-medium">{route.name}</TableCell>
                          <TableCell>{route.stops} stops</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{route.students} students</Badge>
                          </TableCell>
                          <TableCell>{route.distance} km</TableCell>
                          <TableCell className="text-sm">
                            {route.startTime} - {route.endTime}
                          </TableCell>
                          <TableCell>{route.vehicle}</TableCell>
                          <TableCell>{route.driver}</TableCell>
                          <TableCell>{getStatusBadge(route.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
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

          {/* Vehicles Tab */}
          <TabsContent value="vehicles">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Vehicles ({vehicles.length})</CardTitle>
                  <Button onClick={() => setCreateVehicleOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Vehicle
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {vehicles.length === 0 ? (
                  <EmptyState type="Vehicles" />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {vehicles.map((vehicle) => (
                      <Card key={vehicle.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">{vehicle.number}</h3>
                              <p className="text-sm text-muted-foreground">{vehicle.model}</p>
                            </div>
                            {getStatusBadge(vehicle.status)}
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Capacity:</span>
                              <span className="font-medium">{vehicle.capacity} seats</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">GPS:</span>
                              <Badge
                                className={
                                  vehicle.gps === "active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }
                              >
                                {vehicle.gps}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Fuel:</span>
                              <div className="flex items-center gap-2">
                                <div className="w-24 bg-muted rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${
                                      vehicle.fuel > 50
                                        ? "bg-green-500"
                                        : vehicle.fuel > 25
                                        ? "bg-orange-500"
                                        : "bg-red-500"
                                    }`}
                                    style={{ width: `${vehicle.fuel}%` }}
                                  />
                                </div>
                                <span className="font-medium">{vehicle.fuel}%</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Next Service:</span>
                              <span className="font-medium">{vehicle.nextService}</span>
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

          {/* Drivers Tab */}
          <TabsContent value="drivers">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Drivers ({drivers.length})</CardTitle>
                  <Button onClick={() => setCreateDriverOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Driver
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {drivers.length === 0 ? (
                  <EmptyState type="Drivers" />
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>License</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Experience</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Assigned Route</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {drivers.map((driver) => (
                        <TableRow key={driver.id}>
                          <TableCell className="font-medium">{driver.name}</TableCell>
                          <TableCell className="font-mono text-sm">
                            {driver.license}
                          </TableCell>
                          <TableCell>{driver.phone}</TableCell>
                          <TableCell>{driver.experience}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <span className="font-semibold">{driver.rating}</span>
                              <span className="text-yellow-500">★</span>
                            </div>
                          </TableCell>
                          <TableCell>{driver.assignedRoute}</TableCell>
                          <TableCell>{getStatusBadge(driver.status)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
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

          {/* Students Tab */}
          <TabsContent value="students">
            <Card>
              <CardHeader>
                <CardTitle>Students Using Transport ({studentTransport.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {studentTransport.length === 0 ? (
                  <EmptyState type="Student Mappings" />
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Route</TableHead>
                        <TableHead>Stop</TableHead>
                        <TableHead>Pickup Time</TableHead>
                        <TableHead>Drop Time</TableHead>
                        <TableHead>Monthly Fee</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {studentTransport.map((st) => (
                        <TableRow key={st.id}>
                          <TableCell className="font-medium">{st.studentName}</TableCell>
                          <TableCell>{st.class}</TableCell>
                          <TableCell>{st.route}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-muted-foreground" />
                              {st.stop}
                            </div>
                          </TableCell>
                          <TableCell>{st.pickupTime}</TableCell>
                          <TableCell>{st.dropTime}</TableCell>
                          <TableCell className="font-semibold">₹{st.fee}</TableCell>
                          <TableCell>{getFeeStatusBadge(st.feeStatus)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Live Tracking Tab */}
          <TabsContent value="tracking">
            <Card>
              <CardHeader>
                <CardTitle>Live Vehicle Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Map className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">GPS Tracking</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Real-time GPS tracking integration ready
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Integrate with Google Maps API or fleet tracking system
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Create Route Dialog */}
        <Dialog open={createRouteOpen} onOpenChange={setCreateRouteOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Route</DialogTitle>
              <DialogDescription>Add a new transport route</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Route Name *</label>
                <Input
                  placeholder="Route A - North Sector"
                  value={newRoute.name}
                  onChange={(e) => setNewRoute({ ...newRoute, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Number of Stops</label>
                  <Input
                    type="number"
                    placeholder="12"
                    value={newRoute.stops}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, stops: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Distance (km)</label>
                  <Input
                    type="number"
                    placeholder="25"
                    value={newRoute.distance}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, distance: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Start Time</label>
                  <Input
                    type="time"
                    value={newRoute.startTime}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, startTime: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">End Time</label>
                  <Input
                    type="time"
                    value={newRoute.endTime}
                    onChange={(e) => setNewRoute({ ...newRoute, endTime: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateRouteOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateRoute}>Create Route</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}