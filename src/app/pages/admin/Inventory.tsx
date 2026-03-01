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
  Package,
  Search,
  Plus,
  Edit,
  Trash2,
  AlertTriangle,
  TrendingDown,
  Barcode,
  Download,
  ShoppingCart,
  Users,
  Calendar,
  IndianRupee,
  Eye,
} from "lucide-react";

interface InventoryItem {
  id: string;
  code: string;
  name: string;
  category: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  location: string;
  supplier: string;
  price: number;
  lastRestocked: string;
  status: "in-stock" | "low-stock" | "out-of-stock";
}

interface PurchaseOrder {
  id: string;
  orderNumber: string;
  vendor: string;
  items: string[];
  totalAmount: number;
  orderDate: string;
  expectedDelivery: string;
  status: "pending" | "approved" | "delivered" | "cancelled";
}

const mockInventoryItems: InventoryItem[] = [
  {
    id: "1",
    code: "INV-001",
    name: "A4 Paper (Ream)",
    category: "Stationery",
    quantity: 150,
    minQuantity: 50,
    unit: "Reams",
    location: "Store Room A",
    supplier: "Office Supplies Co.",
    price: 250,
    lastRestocked: "2026-02-20",
    status: "in-stock",
  },
  {
    id: "2",
    code: "INV-002",
    name: "Whiteboard Markers",
    category: "Stationery",
    quantity: 25,
    minQuantity: 30,
    unit: "Boxes",
    location: "Store Room A",
    supplier: "School Essentials Ltd.",
    price: 180,
    lastRestocked: "2026-02-15",
    status: "low-stock",
  },
  {
    id: "3",
    code: "INV-003",
    name: "Classroom Projector",
    category: "Electronics",
    quantity: 5,
    minQuantity: 2,
    unit: "Units",
    location: "IT Store",
    supplier: "TechPro Systems",
    price: 45000,
    lastRestocked: "2026-01-10",
    status: "in-stock",
  },
  {
    id: "4",
    code: "INV-004",
    name: "Laboratory Beakers (500ml)",
    category: "Lab Equipment",
    quantity: 0,
    minQuantity: 20,
    unit: "Pieces",
    location: "Science Lab",
    supplier: "LabGear India",
    price: 150,
    lastRestocked: "2025-12-05",
    status: "out-of-stock",
  },
  {
    id: "5",
    code: "INV-005",
    name: "Sports Equipment - Footballs",
    category: "Sports",
    quantity: 12,
    minQuantity: 10,
    unit: "Units",
    location: "Sports Store",
    supplier: "Sports Arena",
    price: 800,
    lastRestocked: "2026-02-01",
    status: "in-stock",
  },
];

const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: "1",
    orderNumber: "PO-2026-001",
    vendor: "Office Supplies Co.",
    items: ["A4 Paper (Ream)", "Whiteboard Markers"],
    totalAmount: 25000,
    orderDate: "2026-02-25",
    expectedDelivery: "2026-03-05",
    status: "pending",
  },
  {
    id: "2",
    orderNumber: "PO-2026-002",
    vendor: "LabGear India",
    items: ["Laboratory Beakers (500ml)", "Test Tubes"],
    totalAmount: 8500,
    orderDate: "2026-02-23",
    expectedDelivery: "2026-03-03",
    status: "approved",
  },
];

export default function Inventory() {
  const { isLoading, error, hasPermission } = useModuleStates();
  const [items, setItems] = useState(mockInventoryItems);
  const [purchaseOrders, setPurchaseOrders] = useState(mockPurchaseOrders);
  const [activeTab, setActiveTab] = useState("items");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [createPOOpen, setCreatePOOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [newItem, setNewItem] = useState({
    code: "",
    name: "",
    category: "",
    quantity: 0,
    minQuantity: 0,
    unit: "",
    location: "",
    supplier: "",
    price: 0,
  });

  const categories = [
    "All",
    "Stationery",
    "Electronics",
    "Lab Equipment",
    "Sports",
    "Furniture",
    "Cleaning Supplies",
  ];

  const statuses = ["All", "In Stock", "Low Stock", "Out of Stock"];

  const filteredInventory = items.filter((item) => {
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      filterCategory === "all" || filterCategory === "All" || item.category === filterCategory;

    const matchesStatus =
      filterStatus === "all" ||
      filterStatus === "All" ||
      item.status === filterStatus.toLowerCase().replace(" ", "-");

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const lowStockItems = items.filter((item) => item.status === "low-stock");
  const outOfStockItems = items.filter((item) => item.status === "out-of-stock");
  const totalValue = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in-stock":
        return <Badge className="bg-green-100 text-green-700">In Stock</Badge>;
      case "low-stock":
        return <Badge className="bg-orange-100 text-orange-700">Low Stock</Badge>;
      case "out-of-stock":
        return <Badge className="bg-red-100 text-red-700">Out of Stock</Badge>;
      default:
        return null;
    }
  };

  const getPOStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>;
      case "approved":
        return <Badge className="bg-blue-100 text-blue-700">Approved</Badge>;
      case "delivered":
        return <Badge className="bg-green-100 text-green-700">Delivered</Badge>;
      case "cancelled":
        return <Badge className="bg-red-100 text-red-700">Cancelled</Badge>;
      default:
        return null;
    }
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.code) {
      toast.error("Please fill required fields");
      return;
    }

    let status: "in-stock" | "low-stock" | "out-of-stock" = "in-stock";
    if (newItem.quantity === 0) status = "out-of-stock";
    else if (newItem.quantity < newItem.minQuantity) status = "low-stock";

    const item: InventoryItem = {
      id: Date.now().toString(),
      ...newItem,
      lastRestocked: new Date().toISOString().split("T")[0],
      status,
    };

    setItems([...items, item]);
    setAddItemOpen(false);
    setNewItem({
      code: "",
      name: "",
      category: "",
      quantity: 0,
      minQuantity: 0,
      unit: "",
      location: "",
      supplier: "",
      price: 0,
    });
    toast.success("Item added successfully");
  };

  const handleUpdateStock = (itemId: string, newQuantity: number) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          let status: "in-stock" | "low-stock" | "out-of-stock" = "in-stock";
          if (newQuantity === 0) status = "out-of-stock";
          else if (newQuantity < item.minQuantity) status = "low-stock";

          return { ...item, quantity: newQuantity, status };
        }
        return item;
      })
    );
    toast.success("Stock updated");
  };

  const openDetails = (item: InventoryItem) => {
    setSelectedItem(item);
    setDetailsOpen(true);
  };

  return (
    <ModuleWrapper
      title="Inventory Management"
      description="Track and manage school inventory and assets"
      isLoading={isLoading}
      error={error}
      hasPermission={hasPermission}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Inventory Management</h1>
                <p className="text-muted-foreground">
                  Track and manage school inventory and assets
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => toast.success("Inventory exported!")}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setAddItemOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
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
                  <p className="text-sm text-muted-foreground mb-1">Total Items</p>
                  <p className="text-2xl font-bold">{items.length}</p>
                </div>
                <Package className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Low Stock Alerts</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {lowStockItems.length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Out of Stock</p>
                  <p className="text-2xl font-bold text-red-600">
                    {outOfStockItems.length}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Value</p>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{totalValue.toLocaleString()}
                  </p>
                </div>
                <IndianRupee className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="items">Inventory Items</TabsTrigger>
            <TabsTrigger value="purchase">Purchase Orders</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          {/* Inventory Items Tab */}
          <TabsContent value="items">
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventory Items ({filteredInventory.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Item Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Supplier</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInventory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Barcode className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-xs">{item.code}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-semibold">
                              {item.quantity} {item.unit}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Min: {item.minQuantity}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{item.location}</TableCell>
                        <TableCell>{item.supplier}</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openDetails(item)}
                            >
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
              </CardContent>
            </Card>
          </TabsContent>

          {/* Purchase Orders Tab */}
          <TabsContent value="purchase">
            <div className="flex justify-end mb-6">
              <Button onClick={() => setCreatePOOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Purchase Order
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Purchase Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order Number</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Order Date</TableHead>
                      <TableHead>Expected Delivery</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {purchaseOrders.map((po) => (
                      <TableRow key={po.id}>
                        <TableCell className="font-mono font-semibold">
                          {po.orderNumber}
                        </TableCell>
                        <TableCell>{po.vendor}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{po.items.length} items</Badge>
                        </TableCell>
                        <TableCell className="font-semibold">
                          ₹{po.totalAmount.toLocaleString()}
                        </TableCell>
                        <TableCell>{po.orderDate}</TableCell>
                        <TableCell>{po.expectedDelivery}</TableCell>
                        <TableCell>{getPOStatusBadge(po.status)}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts">
            <div className="space-y-6">
              {/* Low Stock Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    Low Stock Alerts ({lowStockItems.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {lowStockItems.length === 0 ? (
                    <p className="text-center py-8 text-muted-foreground">
                      No low stock alerts
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {lowStockItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-4 border rounded-lg"
                        >
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                              Current: {item.quantity} {item.unit} | Minimum:{" "}
                              {item.minQuantity} {item.unit}
                            </p>
                          </div>
                          <Button size="sm">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Reorder
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Out of Stock Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-red-500" />
                    Out of Stock Items ({outOfStockItems.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {outOfStockItems.length === 0 ? (
                    <p className="text-center py-8 text-muted-foreground">
                      No out of stock items
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {outOfStockItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-4 border rounded-lg bg-red-50 border-red-200"
                        >
                          <div>
                            <p className="font-medium text-red-700">{item.name}</p>
                            <p className="text-sm text-red-600">
                              Last restocked: {item.lastRestocked}
                            </p>
                          </div>
                          <Button size="sm" variant="destructive">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Urgent Reorder
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Add Item Dialog */}
        <Dialog open={addItemOpen} onOpenChange={setAddItemOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Item</DialogTitle>
              <DialogDescription>
                Add a new item to inventory
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Item Code *</label>
                <Input
                  placeholder="INV-001"
                  value={newItem.code}
                  onChange={(e) => setNewItem({ ...newItem, code: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Item Name *</label>
                <Input
                  placeholder="Item name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select
                  value={newItem.category}
                  onValueChange={(value) => setNewItem({ ...newItem, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.slice(1).map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Unit</label>
                <Input
                  placeholder="e.g., Pieces, Reams"
                  value={newItem.unit}
                  onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Quantity</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newItem.quantity}
                  onChange={(e) =>
                    setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 0 })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Minimum Quantity</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newItem.minQuantity}
                  onChange={(e) =>
                    setNewItem({ ...newItem, minQuantity: parseInt(e.target.value) || 0 })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Location</label>
                <Input
                  placeholder="Store Room A"
                  value={newItem.location}
                  onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Supplier</label>
                <Input
                  placeholder="Supplier name"
                  value={newItem.supplier}
                  onChange={(e) => setNewItem({ ...newItem, supplier: e.target.value })}
                />
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium mb-2 block">Price per Unit (₹)</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newItem.price}
                  onChange={(e) =>
                    setNewItem({ ...newItem, price: parseFloat(e.target.value) || 0 })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddItemOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddItem}>Add Item</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Item Details Dialog */}
        <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
          <DialogContent className="max-w-2xl">
            {selectedItem && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedItem.name}</DialogTitle>
                  <DialogDescription>Complete item information</DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Item Code
                      </h4>
                      <p className="font-mono">{selectedItem.code}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Category
                      </h4>
                      <Badge variant="outline">{selectedItem.category}</Badge>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Current Quantity
                      </h4>
                      <p className="text-2xl font-bold">
                        {selectedItem.quantity} {selectedItem.unit}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Minimum Quantity
                      </h4>
                      <p className="text-2xl font-bold text-orange-600">
                        {selectedItem.minQuantity} {selectedItem.unit}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Location
                      </h4>
                      <p>{selectedItem.location}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Supplier
                      </h4>
                      <p>{selectedItem.supplier}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Price per Unit
                      </h4>
                      <p className="text-lg font-semibold">₹{selectedItem.price}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Total Value
                      </h4>
                      <p className="text-lg font-semibold text-green-600">
                        ₹{(selectedItem.quantity * selectedItem.price).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Last Restocked
                      </h4>
                      <p>{selectedItem.lastRestocked}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Status
                      </h4>
                      {getStatusBadge(selectedItem.status)}
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ModuleWrapper>
  );
}