import { Bus, MapPin, Users, Plus, Edit, Trash2, Eye, Home, LogOut, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
import { useAuth } from "../../contexts/AuthContext";

// Mock Data
const routes = [
  { id: 1, name: "Route A - North", stops: 12, students: 45, vehicle: "BUS-001", driver: "Rajesh Kumar", status: "active" },
  { id: 2, name: "Route B - South", stops: 10, students: 38, vehicle: "BUS-002", driver: "Amit Singh", status: "active" },
  { id: 3, name: "Route C - East", stops: 15, students: 52, vehicle: "BUS-003", driver: "Suresh Sharma", status: "active" },
  { id: 4, name: "Route D - West", stops: 8, students: 30, vehicle: "BUS-004", driver: "Vikram Patel", status: "maintenance" },
];

const vehicles = [
  { id: 1, number: "BUS-001", model: "Ashok Leyland Viking", capacity: 50, year: 2022, gps: "Active", status: "active" },
  { id: 2, number: "BUS-002", model: "Tata Starbus", capacity: 45, year: 2023, gps: "Active", status: "active" },
  { id: 3, number: "BUS-003", model: "Eicher Skyline", capacity: 55, year: 2021, gps: "Active", status: "active" },
  { id: 4, number: "BUS-004", model: "Ashok Leyland Viking", capacity: 50, year: 2020, gps: "Inactive", status: "maintenance" },
];

const drivers = [
  { id: 1, name: "Rajesh Kumar", license: "DL-1234567890", phone: "+91 98765 43210", experience: "15 years", status: "active" },
  { id: 2, name: "Amit Singh", license: "DL-9876543210", phone: "+91 98765 43211", experience: "12 years", status: "active" },
  { id: 3, name: "Suresh Sharma", license: "DL-4567891230", phone: "+91 98765 43212", experience: "18 years", status: "active" },
  { id: 4, name: "Vikram Patel", license: "DL-7891234560", phone: "+91 98765 43213", experience: "10 years", status: "leave" },
];

const studentMapping = [
  { id: 1, name: "Aarav Sharma", class: "10-A", route: "Route A - North", stop: "Green Park", fee: 2000 },
  { id: 2, name: "Diya Patel", class: "9-B", route: "Route A - North", stop: "Central Market", fee: 2000 },
  { id: 3, name: "Reyansh Joshi", class: "10-A", route: "Route B - South", stop: "Mall Road", fee: 2500 },
  { id: 4, name: "Ananya Singh", class: "8-C", route: "Route C - East", stop: "Railway Station", fee: 1800 },
];

export default function TransportManagement() {
  const [createRouteOpen, setCreateRouteOpen] = useState(false);
  const [createVehicleOpen, setCreateVehicleOpen] = useState(false);
  const [createDriverOpen, setCreateDriverOpen] = useState(false);
  const [mapStudentOpen, setMapStudentOpen] = useState(false);
  const { isLoading, error, hasPermission } = useModuleStates();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleCreateRoute = () => {
    toast.success("Route created successfully!");
    setCreateRouteOpen(false);
  };

  const handleCreateVehicle = () => {
    toast.success("Vehicle added successfully!");
    setCreateVehicleOpen(false);
  };

  const handleCreateDriver = () => {
    toast.success("Driver added successfully!");
    setCreateDriverOpen(false);
  };

  const handleMapStudent = () => {
    toast.success("Student mapped to route successfully!");
    setMapStudentOpen(false);
  };

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Transport Management</h1>
              <p className="text-muted-foreground">Manage routes, vehicles, and drivers</p>
            </div>
            <div className="flex gap-2">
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

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Routes</p>
                    <h3 className="text-3xl font-bold">{routes.length}</h3>
                  </div>
                  <MapPin className="h-12 w-12 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Vehicles</p>
                    <h3 className="text-3xl font-bold">{vehicles.length}</h3>
                  </div>
                  <Bus className="h-12 w-12 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Drivers</p>
                    <h3 className="text-3xl font-bold">{drivers.length}</h3>
                  </div>
                  <Users className="h-12 w-12 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Students Using Transport</p>
                    <h3 className="text-3xl font-bold">{studentMapping.length}</h3>
                  </div>
                  <Users className="h-12 w-12 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="routes" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="routes">Routes</TabsTrigger>
              <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
              <TabsTrigger value="drivers">Drivers</TabsTrigger>
              <TabsTrigger value="mapping">Student Mapping</TabsTrigger>
            </TabsList>

            {/* Routes Tab */}
            <TabsContent value="routes" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Route Management</CardTitle>
                    <Button onClick={() => setCreateRouteOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Route
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Route Name</TableHead>
                        <TableHead>Stops</TableHead>
                        <TableHead>Students</TableHead>
                        <TableHead>Vehicle</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {routes.map((route) => (
                        <TableRow key={route.id}>
                          <TableCell className="font-medium">{route.name}</TableCell>
                          <TableCell>{route.stops}</TableCell>
                          <TableCell>{route.students}</TableCell>
                          <TableCell>{route.vehicle}</TableCell>
                          <TableCell>{route.driver}</TableCell>
                          <TableCell>
                            <Badge variant={route.status === "active" ? "default" : "destructive"}>
                              {route.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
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

            {/* Vehicles Tab */}
            <TabsContent value="vehicles" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Vehicle Management</CardTitle>
                    <Button onClick={() => setCreateVehicleOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Vehicle
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Vehicle Number</TableHead>
                        <TableHead>Model</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>GPS Status</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {vehicles.map((vehicle) => (
                        <TableRow key={vehicle.id}>
                          <TableCell className="font-medium">{vehicle.number}</TableCell>
                          <TableCell>{vehicle.model}</TableCell>
                          <TableCell>{vehicle.capacity} seats</TableCell>
                          <TableCell>{vehicle.year}</TableCell>
                          <TableCell>
                            <Badge variant={vehicle.gps === "Active" ? "default" : "secondary"}>
                              {vehicle.gps}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={vehicle.status === "active" ? "default" : "destructive"}>
                              {vehicle.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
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

            {/* Drivers Tab */}
            <TabsContent value="drivers" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Driver Management</CardTitle>
                    <Button onClick={() => setCreateDriverOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Driver
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>License Number</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Experience</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {drivers.map((driver) => (
                        <TableRow key={driver.id}>
                          <TableCell className="font-medium">{driver.name}</TableCell>
                          <TableCell>{driver.license}</TableCell>
                          <TableCell>{driver.phone}</TableCell>
                          <TableCell>{driver.experience}</TableCell>
                          <TableCell>
                            <Badge variant={driver.status === "active" ? "default" : "secondary"}>
                              {driver.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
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

            {/* Student Mapping Tab */}
            <TabsContent value="mapping" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Student Route Mapping</CardTitle>
                    <Button onClick={() => setMapStudentOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Map Student
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Route</TableHead>
                        <TableHead>Stop</TableHead>
                        <TableHead>Monthly Fee</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {studentMapping.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.name}</TableCell>
                          <TableCell>{student.class}</TableCell>
                          <TableCell>{student.route}</TableCell>
                          <TableCell>{student.stop}</TableCell>
                          <TableCell>₹{student.fee}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="h-3 w-3" />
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

          {/* Create Route Dialog */}
          <Dialog open={createRouteOpen} onOpenChange={setCreateRouteOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Route</DialogTitle>
                <DialogDescription>Set up a new transport route</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Route Name</Label>
                    <Input placeholder="e.g., Route E - Central" />
                  </div>
                  <div className="space-y-2">
                    <Label>Number of Stops</Label>
                    <Input type="number" placeholder="10" />
                  </div>
                  <div className="space-y-2">
                    <Label>Assign Vehicle</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vehicle" />
                      </SelectTrigger>
                      <SelectContent>
                        {vehicles.map((vehicle) => (
                          <SelectItem key={vehicle.id} value={vehicle.number}>
                            {vehicle.number} - {vehicle.model}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Assign Driver</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select driver" />
                      </SelectTrigger>
                      <SelectContent>
                        {drivers.map((driver) => (
                          <SelectItem key={driver.id} value={driver.name}>
                            {driver.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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

          {/* Create Vehicle Dialog */}
          <Dialog open={createVehicleOpen} onOpenChange={setCreateVehicleOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Vehicle</DialogTitle>
                <DialogDescription>Register a new vehicle</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Vehicle Number</Label>
                  <Input placeholder="e.g., BUS-005" />
                </div>
                <div className="space-y-2">
                  <Label>Model</Label>
                  <Input placeholder="e.g., Ashok Leyland Viking" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Capacity</Label>
                    <Input type="number" placeholder="50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Year</Label>
                    <Input type="number" placeholder="2024" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateVehicleOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateVehicle}>Add Vehicle</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Create Driver Dialog */}
          <Dialog open={createDriverOpen} onOpenChange={setCreateDriverOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Driver</DialogTitle>
                <DialogDescription>Register a new driver</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Driver Name</Label>
                  <Input placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <Label>License Number</Label>
                  <Input placeholder="e.g., DL-1234567890" />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input placeholder="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label>Experience</Label>
                  <Input placeholder="e.g., 10 years" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateDriverOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateDriver}>Add Driver</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Map Student Dialog */}
          <Dialog open={mapStudentOpen} onOpenChange={setMapStudentOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Map Student to Route</DialogTitle>
                <DialogDescription>Assign a student to a transport route</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Student</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select student" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Aarav Sharma - 10-A</SelectItem>
                      <SelectItem value="2">Diya Patel - 9-B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Select Route</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select route" />
                    </SelectTrigger>
                    <SelectContent>
                      {routes.map((route) => (
                        <SelectItem key={route.id} value={route.name}>
                          {route.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Stop Location</Label>
                  <Input placeholder="e.g., Green Park" />
                </div>
                <div className="space-y-2">
                  <Label>Monthly Fee</Label>
                  <Input type="number" placeholder="2000" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setMapStudentOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleMapStudent}>Map Student</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}