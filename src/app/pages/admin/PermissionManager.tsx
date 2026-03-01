import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function PermissionManager() {
  const { isLoading, error, hasPermission } = useModuleStates();

  const [roles, setRoles] = useState(mockRoles);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [newRole, setNewRole] = useState({ name: "", description: "" });
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const modules = [...new Set(allPermissions.map(p => p.module))];

  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openEditDialog = (role: Role) => {
    setSelectedRole(role);
    setSelectedPermissions(role.permissions);
    setEditDialogOpen(true);
  };

  const openCreateDialog = () => {
    setNewRole({ name: "", description: "" });
    setSelectedPermissions([]);
    setCreateDialogOpen(true);
  };

  const openDeleteDialog = (role: Role) => {
    setSelectedRole(role);
    setDeleteDialogOpen(true);
  };

  const handleCreateRole = () => {
    if (!newRole.name.trim()) {
      toast.error("Role name is required");
      return;
    }

    const role: Role = {
      id: Date.now().toString(),
      name: newRole.name,
      description: newRole.description,
      userCount: 0,
      permissions: selectedPermissions,
      isSystem: false,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setRoles([...roles, role]);
    setCreateDialogOpen(false);
    toast.success(`Role "${newRole.name}" created successfully`);
  };

  const handleUpdateRole = () => {
    if (!selectedRole) return;

    setRoles(roles.map(role =>
      role.id === selectedRole.id
        ? { ...role, permissions: selectedPermissions }
        : role
    ));
    setEditDialogOpen(false);
    toast.success(`Role "${selectedRole.name}" updated successfully`);
  };

  const handleDeleteRole = () => {
    if (!selectedRole) return;

    if (selectedRole.isSystem) {
      toast.error("Cannot delete system roles");
      return;
    }

    setRoles(roles.filter(role => role.id !== selectedRole.id));
    setDeleteDialogOpen(false);
    toast.success(`Role "${selectedRole.name}" deleted successfully`);
  };

  const handleCloneRole = (role: Role) => {
    const clonedRole: Role = {
      ...role,
      id: Date.now().toString(),
      name: `${role.name} (Copy)`,
      userCount: 0,
      isSystem: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setRoles([...roles, clonedRole]);
    toast.success(`Role cloned successfully`);
  };

  const togglePermission = (permissionId: string) => {
    setSelectedPermissions(prev =>
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const toggleModulePermissions = (module: string) => {
    const modulePermissions = allPermissions
      .filter(p => p.module === module)
      .map(p => p.id);
    
    const allSelected = modulePermissions.every(id => selectedPermissions.includes(id));
    
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(id => !modulePermissions.includes(id)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...modulePermissions])]);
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
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">Permission Manager</h1>
                    <p className="text-muted-foreground">
                      Manage roles and permissions for your organization
                    </p>
                  </div>
                </div>
                <Button onClick={openCreateDialog}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Role
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Roles</p>
                      <p className="text-2xl font-bold">{roles.length}</p>
                    </div>
                    <Shield className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">System Roles</p>
                      <p className="text-2xl font-bold">
                        {roles.filter(r => r.isSystem).length}
                      </p>
                    </div>
                    <Lock className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Custom Roles</p>
                      <p className="text-2xl font-bold">
                        {roles.filter(r => !r.isSystem).length}
                      </p>
                    </div>
                    <Unlock className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                      <p className="text-2xl font-bold">
                        {roles.reduce((sum, role) => sum + role.userCount, 0)}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-purple-500" />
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
                    placeholder="Search roles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Roles Table */}
            <Card>
              <CardHeader>
                <CardTitle>Roles & Permissions</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Role Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Users</TableHead>
                      <TableHead>Permissions</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRoles.map((role) => (
                      <TableRow key={role.id}>
                        <TableCell className="font-medium">{role.name}</TableCell>
                        <TableCell className="max-w-xs truncate">{role.description}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{role.userCount} users</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {role.permissions.length} permissions
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {role.isSystem ? (
                            <Badge className="bg-orange-100 text-orange-700">
                              <Lock className="h-3 w-3 mr-1" />
                              System
                            </Badge>
                          ) : (
                            <Badge className="bg-green-100 text-green-700">
                              <Unlock className="h-3 w-3 mr-1" />
                              Custom
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditDialog(role)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCloneRole(role)}
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            {!role.isSystem && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openDeleteDialog(role)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Create Role Dialog */}
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Role</DialogTitle>
                  <DialogDescription>
                    Define a new role and assign permissions
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Role Name</label>
                      <Input
                        placeholder="Enter role name"
                        value={newRole.name}
                        onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Description</label>
                      <Input
                        placeholder="Enter role description"
                        value={newRole.description}
                        onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4">Assign Permissions</h4>
                    <Tabs defaultValue={modules[0]}>
                      <TabsList className="grid w-full grid-cols-5">
                        {modules.slice(0, 5).map((module) => (
                          <TabsTrigger key={module} value={module}>
                            {module}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      {modules.map((module) => (
                        <TabsContent key={module} value={module} className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <span className="font-medium">{module} Module</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleModulePermissions(module)}
                            >
                              Select All
                            </Button>
                          </div>
                          <div className="space-y-2">
                            {allPermissions
                              .filter((p) => p.module === module)
                              .map((permission) => (
                                <div
                                  key={permission.id}
                                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                                >
                                  <div className="flex items-center gap-3">
                                    <Checkbox
                                      checked={selectedPermissions.includes(permission.id)}
                                      onCheckedChange={() => togglePermission(permission.id)}
                                    />
                                    <div>
                                      <p className="font-medium text-sm">{permission.action}</p>
                                      <p className="text-xs text-muted-foreground">
                                        {permission.description}
                                      </p>
                                    </div>
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {permission.id}
                                  </Badge>
                                </div>
                              ))}
                          </div>
                        </TabsContent>
                      ))}
                    </Tabs>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm font-medium mb-2">Selected Permissions Summary</p>
                    <p className="text-2xl font-bold text-primary">{selectedPermissions.length}</p>
                    <p className="text-xs text-muted-foreground">
                      out of {allPermissions.length} total permissions
                    </p>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateRole}>Create Role</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Edit Role Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                {selectedRole && (
                  <>
                    <DialogHeader>
                      <DialogTitle>Edit Role: {selectedRole.name}</DialogTitle>
                      <DialogDescription>
                        Modify permissions for this role
                        {selectedRole.isSystem && (
                          <Badge variant="destructive" className="ml-2">
                            System Role - Limited Editing
                          </Badge>
                        )}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-4">Manage Permissions</h4>
                        <Tabs defaultValue={modules[0]}>
                          <TabsList className="grid w-full grid-cols-5">
                            {modules.slice(0, 5).map((module) => (
                              <TabsTrigger key={module} value={module}>
                                {module}
                              </TabsTrigger>
                            ))}
                          </TabsList>
                          {modules.map((module) => (
                            <TabsContent key={module} value={module} className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                <span className="font-medium">{module} Module</span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => toggleModulePermissions(module)}
                                >
                                  Toggle All
                                </Button>
                              </div>
                              <div className="space-y-2">
                                {allPermissions
                                  .filter((p) => p.module === module)
                                  .map((permission) => (
                                    <div
                                      key={permission.id}
                                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                                    >
                                      <div className="flex items-center gap-3">
                                        <Checkbox
                                          checked={selectedPermissions.includes(permission.id)}
                                          onCheckedChange={() => togglePermission(permission.id)}
                                        />
                                        <div>
                                          <p className="font-medium text-sm">{permission.action}</p>
                                          <p className="text-xs text-muted-foreground">
                                            {permission.description}
                                          </p>
                                        </div>
                                      </div>
                                      <Badge variant="outline" className="text-xs">
                                        {permission.id}
                                      </Badge>
                                    </div>
                                  ))}
                              </div>
                            </TabsContent>
                          ))}
                        </Tabs>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleUpdateRole}>Save Changes</Button>
                    </DialogFooter>
                  </>
                )}
              </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
              <DialogContent>
                {selectedRole && (
                  <>
                    <DialogHeader>
                      <DialogTitle>Delete Role</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to delete "{selectedRole.name}"?
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
                        <p className="text-sm text-destructive font-medium mb-2">
                          ⚠️ Warning: This action cannot be undone
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {selectedRole.userCount} user(s) currently have this role. They will lose
                          all associated permissions.
                        </p>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button variant="destructive" onClick={handleDeleteRole}>
                        Delete Role
                      </Button>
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