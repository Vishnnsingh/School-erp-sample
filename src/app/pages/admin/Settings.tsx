import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../../components/ui/dialog";
import { Settings as SettingsIcon, Users, Shield, Bell, Database, Lock, Plus, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

// Mock Data
const roles = [
  { id: 1, name: "Super Admin", users: 2, permissions: 45, color: "red" },
  { id: 2, name: "Admin", users: 5, permissions: 38, color: "blue" },
  { id: 3, name: "Teacher", users: 50, permissions: 25, color: "green" },
  { id: 4, name: "Parent", users: 300, permissions: 12, color: "purple" },
  { id: 5, name: "Student", users: 500, permissions: 8, color: "orange" },
];

const permissions = [
  { module: "Student Management", view: true, create: true, edit: true, delete: true },
  { module: "Teacher Management", view: true, create: true, edit: true, delete: false },
  { module: "Fee Management", view: true, create: true, edit: true, delete: false },
  { module: "Results", view: true, create: true, edit: true, delete: true },
  { module: "Transport", view: true, create: false, edit: false, delete: false },
  { module: "Reports", view: true, create: false, edit: false, delete: false },
];

export default function SettingsPage() {
  const [createRoleOpen, setCreateRoleOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<typeof roles[0] | null>(null);
  const { isLoading, error, hasPermission } = useModuleStates();

  const handleCreateRole = () => {
    toast.success("Role created successfully!");
    setCreateRoleOpen(false);
  };

  return (
    <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-6 sticky top-0 z-50 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SettingsIcon className="h-8 w-8" />
                <div>
                  <h1 className="text-2xl font-bold">System Settings</h1>
                  <p className="text-primary-foreground/80 text-sm">Manage roles, permissions, and system configuration</p>
                </div>
              </div>
              <Link to="/admin">
                <Button variant="ghost" className="text-primary-foreground hover:bg-white/20">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Tabs defaultValue="roles" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="roles">Roles</TabsTrigger>
              <TabsTrigger value="permissions">Permissions</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="general">General</TabsTrigger>
            </TabsList>

            {/* Roles Tab */}
            <TabsContent value="roles" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Role Management</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Create and manage user roles
                      </p>
                    </div>
                    <Button onClick={() => setCreateRoleOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Role
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roles.map((role, index) => (
                      <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="hover:shadow-lg transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <Badge className={`bg-${role.color}-500`}>{role.name}</Badge>
                              <div className="flex gap-2">
                                <Button size="sm" variant="ghost" onClick={() => setSelectedRole(role)}>
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">Total Users</span>
                                </div>
                                <span className="font-semibold">{role.users}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Shield className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">Permissions</span>
                                </div>
                                <span className="font-semibold">{role.permissions}</span>
                              </div>
                            </div>
                            <Button className="w-full mt-4" variant="outline" onClick={() => setSelectedRole(role)}>
                              Manage Permissions
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Permissions Tab */}
            <TabsContent value="permissions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Permission Control</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Manage module-wise permissions for roles
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <Label>Select Role</Label>
                    <div className="flex gap-2 mt-2">
                      {roles.map((role) => (
                        <Button
                          key={role.id}
                          variant={selectedRole?.id === role.id ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedRole(role)}
                        >
                          {role.name}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {selectedRole && (
                    <div className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-4">
                        Permissions for: {selectedRole.name}
                      </h3>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Module</TableHead>
                            <TableHead className="text-center">View</TableHead>
                            <TableHead className="text-center">Create</TableHead>
                            <TableHead className="text-center">Edit</TableHead>
                            <TableHead className="text-center">Delete</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {permissions.map((permission, index) => (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{permission.module}</TableCell>
                              <TableCell className="text-center">
                                <Switch checked={permission.view} />
                              </TableCell>
                              <TableCell className="text-center">
                                <Switch checked={permission.create} />
                              </TableCell>
                              <TableCell className="text-center">
                                <Switch checked={permission.edit} />
                              </TableCell>
                              <TableCell className="text-center">
                                <Switch checked={permission.delete} />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      <div className="flex justify-end gap-2 mt-4">
                        <Button variant="outline">Reset to Default</Button>
                        <Button onClick={() => toast.success("Permissions updated!")}>
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Settings</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Configure system notifications and alerts
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Email Notifications</h4>
                        <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">SMS Notifications</h4>
                        <p className="text-sm text-muted-foreground">Receive notifications via SMS</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Push Notifications</h4>
                        <p className="text-sm text-muted-foreground">Browser push notifications</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Fee Payment Reminders</h4>
                        <p className="text-sm text-muted-foreground">Automatic payment reminders</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Attendance Alerts</h4>
                        <p className="text-sm text-muted-foreground">Low attendance notifications</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Result Publication</h4>
                        <p className="text-sm text-muted-foreground">Notify when results are published</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button onClick={() => toast.success("Notification settings saved!")}>
                      Save Notification Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* General Tab */}
            <TabsContent value="general" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Configure system-wide settings
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>School Name</Label>
                      <Input defaultValue="School Digital Ecosystem" />
                    </div>

                    <div className="space-y-2">
                      <Label>Academic Year</Label>
                      <Input defaultValue="2025-2026" />
                    </div>

                    <div className="space-y-2">
                      <Label>Current Session</Label>
                      <Input defaultValue="Session 1" />
                    </div>

                    <div className="space-y-2">
                      <Label>Time Zone</Label>
                      <Input defaultValue="Asia/Kolkata (IST)" />
                    </div>

                    <div className="space-y-2">
                      <Label>Language</Label>
                      <Input defaultValue="English" />
                    </div>

                    <div className="space-y-2">
                      <Label>Currency</Label>
                      <Input defaultValue="INR (₹)" />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-medium">System Features</h4>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-sm">Maintenance Mode</h5>
                        <p className="text-xs text-muted-foreground">Disable public access for maintenance</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-sm">Two-Factor Authentication</h5>
                        <p className="text-xs text-muted-foreground">Require 2FA for all users</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-sm">Auto Backup</h5>
                        <p className="text-xs text-muted-foreground">Daily automatic database backup</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>

                  <div className="pt-4 border-t flex gap-2">
                    <Button variant="outline">Reset to Defaults</Button>
                    <Button onClick={() => toast.success("Settings saved successfully!")}>
                      Save All Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">Clear Cache</h4>
                    <p className="text-sm text-muted-foreground mb-3">Clear all cached data</p>
                    <Button variant="outline" className="border-red-300 text-red-600">
                      Clear Cache
                    </Button>
                  </div>

                  <div className="border border-red-200 dark:border-red-800 rounded-lg p-4">
                    <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">Reset Database</h4>
                    <p className="text-sm text-muted-foreground mb-3">Reset all data to factory defaults</p>
                    <Button variant="outline" className="border-red-300 text-red-600">
                      Reset Database
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Create Role Dialog */}
          <Dialog open={createRoleOpen} onOpenChange={setCreateRoleOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Role</DialogTitle>
                <DialogDescription>Define a new user role with custom permissions</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Role Name</Label>
                  <Input placeholder="e.g., Librarian" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input placeholder="Brief description of the role" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateRoleOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateRole}>Create Role</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </ModuleWrapper>
  );
}