import { useState } from "react";
import {
  IndianRupee,
  Search,
  Plus,
  Download,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  Receipt,
  Calendar,
  Users,
  TrendingUp,
  Eye,
  Send,
  DollarSign,
  CreditCard,
  Wallet,
  Building,
  Printer,
  FileText
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
import { Progress } from "../../components/ui/progress";
import { Textarea } from "../../components/ui/textarea";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";

export default function Fees() {
  const { isLoading, error, hasPermission } = useModuleStates();

  const [activeTab, setActiveTab] = useState("overview");
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [receiptDialogOpen, setReceiptDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [paymentData, setPaymentData] = useState({
    studentId: "",
    amount: "",
    paymentMode: "",
    transactionId: "",
    remarks: ""
  });

  const feeStats = [
    {
      title: "Total Collection",
      value: "₹45.2L",
      change: "+18%",
      icon: IndianRupee,
      color: "bg-chart-1"
    },
    {
      title: "Pending Dues",
      value: "₹8.5L",
      change: "-5%",
      icon: Clock,
      color: "bg-warning"
    },
    {
      title: "Students Paid",
      value: "2,145",
      change: "+12%",
      icon: CheckCircle2,
      color: "bg-success"
    },
    {
      title: "Defaulters",
      value: "142",
      change: "-8%",
      icon: AlertCircle,
      color: "bg-destructive"
    }
  ];

  const feeStructure = [
    {
      class: "Nursery - KG",
      admissionFee: 10000,
      tuitionFee: 3000,
      examFee: 500,
      activityFee: 1000,
      total: 14500,
      quarterly: 4500
    },
    {
      class: "Class 1-5",
      admissionFee: 12000,
      tuitionFee: 3500,
      examFee: 800,
      activityFee: 1200,
      total: 17500,
      quarterly: 5500
    },
    {
      class: "Class 6-8",
      admissionFee: 15000,
      tuitionFee: 4000,
      examFee: 1000,
      activityFee: 1500,
      total: 21500,
      quarterly: 6500
    },
    {
      class: "Class 9-10",
      admissionFee: 18000,
      tuitionFee: 4500,
      examFee: 1200,
      activityFee: 1800,
      total: 25500,
      quarterly: 7500
    },
    {
      class: "Class 11-12",
      admissionFee: 20000,
      tuitionFee: 5000,
      examFee: 1500,
      activityFee: 2000,
      total: 28500,
      quarterly: 8500
    }
  ];

  const pendingStudents = [
    {
      id: 1,
      name: "Aarav Sharma",
      class: "12th",
      section: "A",
      rollNo: "12A01",
      totalFee: 28500,
      paidAmount: 20000,
      pendingAmount: 8500,
      dueDate: "2026-03-15",
      status: "overdue"
    },
    {
      id: 2,
      name: "Diya Patel",
      class: "11th",
      section: "B",
      rollNo: "11B02",
      totalFee: 28500,
      paidAmount: 8500,
      pendingAmount: 20000,
      dueDate: "2026-03-20",
      status: "pending"
    },
    {
      id: 3,
      name: "Rohan Kumar",
      class: "10th",
      section: "A",
      rollNo: "10A03",
      totalFee: 25500,
      paidAmount: 0,
      pendingAmount: 25500,
      dueDate: "2026-03-10",
      status: "overdue"
    }
  ];

  const monthlyCollection = [
    { month: "Sep", collection: 4200000, target: 4500000 },
    { month: "Oct", collection: 4500000, target: 4500000 },
    { month: "Nov", collection: 3800000, target: 4500000 },
    { month: "Dec", collection: 4100000, target: 4500000 },
    { month: "Jan", collection: 4600000, target: 4500000 },
    { month: "Feb", collection: 4520000, target: 4500000 }
  ];

  const paymentModeData = [
    { name: "Cash", value: 35, color: "#06B6D4" },
    { name: "Online", value: 45, color: "#22C55E" },
    { name: "Cheque", value: 15, color: "#F59E0B" },
    { name: "UPI", value: 5, color: "#8B5CF6" }
  ];

  const handlePaymentSubmit = () => {
    toast.success("Payment recorded successfully!");
    setPaymentDialogOpen(false);
    setPaymentData({
      studentId: "",
      amount: "",
      paymentMode: "",
      transactionId: "",
      remarks: ""
    });
  };

  const handleGenerateReceipt = (student: any) => {
    setSelectedStudent(student);
    setReceiptDialogOpen(true);
  };

  const handlePrintReceipt = () => {
    toast.success("Receipt generated and ready to print!");
  };

  return (
    <AdminLayout>
      <ModuleWrapper isLoading={isLoading} error={error} hasPermission={hasPermission}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Fee Management</h1>
              <p className="text-muted-foreground">Track and manage fee collection</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button onClick={() => setPaymentDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Record Payment
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {feeStats.map((stat, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <Badge className={stat.change.startsWith('+') ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"} variant="outline">
                      {stat.change}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="structure">Fee Structure</TabsTrigger>
              <TabsTrigger value="pending">Pending Dues</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Collection Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Collection Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthlyCollection}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="collection" stroke="#06B6D4" strokeWidth={2} name="Collection" />
                        <Line type="monotone" dataKey="target" stroke="#22C55E" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Payment Mode Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Mode Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={paymentModeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {paymentModeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {paymentModeData.map((mode) => (
                        <div key={mode.name} className="flex items-center justify-between text-sm">
                          <div className="flex items-center">
                            <div
                              className="w-3 h-3 rounded-full mr-2"
                              style={{ backgroundColor: mode.color }}
                            />
                            <span>{mode.name}</span>
                          </div>
                          <span className="font-semibold">{mode.value}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Class-wise Collection Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Class-wise Collection Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { class: "Class 12", collected: 95, total: 100 },
                      { class: "Class 11", collected: 88, total: 100 },
                      { class: "Class 10", collected: 92, total: 100 },
                      { class: "Class 9", collected: 85, total: 100 },
                      { class: "Class 8", collected: 78, total: 100 }
                    ].map((item) => (
                      <div key={item.class}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-medium">{item.class}</span>
                          <span className="text-muted-foreground">{item.collected}%</span>
                        </div>
                        <Progress value={item.collected} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Fee Structure Tab */}
            <TabsContent value="structure" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Annual Fee Structure</CardTitle>
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Structure
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Class</TableHead>
                          <TableHead className="text-right">Admission Fee</TableHead>
                          <TableHead className="text-right">Tuition/Month</TableHead>
                          <TableHead className="text-right">Exam Fee</TableHead>
                          <TableHead className="text-right">Activity Fee</TableHead>
                          <TableHead className="text-right">Quarterly</TableHead>
                          <TableHead className="text-right">Annual Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {feeStructure.map((fee) => (
                          <TableRow key={fee.class}>
                            <TableCell className="font-medium">{fee.class}</TableCell>
                            <TableCell className="text-right">₹{fee.admissionFee.toLocaleString()}</TableCell>
                            <TableCell className="text-right">₹{fee.tuitionFee.toLocaleString()}</TableCell>
                            <TableCell className="text-right">₹{fee.examFee.toLocaleString()}</TableCell>
                            <TableCell className="text-right">₹{fee.activityFee.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-medium">₹{fee.quarterly.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-bold">₹{fee.total.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pending Dues Tab */}
            <TabsContent value="pending" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Students with Pending Dues</CardTitle>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search student..." className="pl-10 w-64" />
                      </div>
                      <Button variant="outline" size="sm">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Class/Section</TableHead>
                        <TableHead className="text-right">Total Fee</TableHead>
                        <TableHead className="text-right">Paid</TableHead>
                        <TableHead className="text-right">Pending</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-muted-foreground">{student.rollNo}</p>
                            </div>
                          </TableCell>
                          <TableCell>{student.class} - {student.section}</TableCell>
                          <TableCell className="text-right">₹{student.totalFee.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-success">₹{student.paidAmount.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-destructive font-medium">₹{student.pendingAmount.toLocaleString()}</TableCell>
                          <TableCell>{new Date(student.dueDate).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge className={student.status === "overdue" ? "bg-destructive" : "bg-warning"}>
                              {student.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <Button size="sm" onClick={() => {
                                setSelectedStudent(student);
                                setPaymentDialogOpen(true);
                              }}>
                                Pay Now
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => handleGenerateReceipt(student)}>
                                <FileText className="h-4 w-4" />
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

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Collection vs Target</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={monthlyCollection}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="collection" fill="#06B6D4" name="Collection" />
                        <Bar dataKey="target" fill="#22C55E" name="Target" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Key Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Collection Rate</span>
                          <span className="text-2xl font-bold">84.2%</span>
                        </div>
                        <Progress value={84.2} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">On-time Payments</span>
                          <span className="text-2xl font-bold">76.5%</span>
                        </div>
                        <Progress value={76.5} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Average Days to Pay</span>
                          <span className="text-2xl font-bold">12 days</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">Discount Given</span>
                          <span className="text-2xl font-bold">₹2.3L</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Payment Entry Dialog */}
          <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Record Payment</DialogTitle>
                <DialogDescription>
                  Enter payment details to record a new transaction
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label>Student ID / Roll Number *</Label>
                  <Input
                    value={paymentData.studentId}
                    onChange={(e) => setPaymentData({ ...paymentData, studentId: e.target.value })}
                    placeholder="Enter student ID or roll number"
                  />
                </div>

                <div>
                  <Label>Amount *</Label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="number"
                      value={paymentData.amount}
                      onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                      placeholder="Enter amount"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label>Payment Mode *</Label>
                  <Select
                    value={paymentData.paymentMode}
                    onValueChange={(value) => setPaymentData({ ...paymentData, paymentMode: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="online">Online Transfer</SelectItem>
                      <SelectItem value="cheque">Cheque</SelectItem>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="card">Card</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Transaction ID / Reference</Label>
                  <Input
                    value={paymentData.transactionId}
                    onChange={(e) => setPaymentData({ ...paymentData, transactionId: e.target.value })}
                    placeholder="Enter transaction ID (optional)"
                  />
                </div>

                <div>
                  <Label>Remarks</Label>
                  <Input
                    value={paymentData.remarks}
                    onChange={(e) => setPaymentData({ ...paymentData, remarks: e.target.value })}
                    placeholder="Add any remarks (optional)"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setPaymentDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handlePaymentSubmit}>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Record Payment
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Receipt Generator Dialog */}
          <Dialog open={receiptDialogOpen} onOpenChange={setReceiptDialogOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Fee Receipt</DialogTitle>
              </DialogHeader>

              {selectedStudent && (
                <div className="space-y-4">
                  {/* Receipt Header */}
                  <div className="text-center border-b pb-4">
                    <h2 className="text-2xl font-bold">SCH - School Digital Ecosystem</h2>
                    <p className="text-sm text-muted-foreground">Fee Payment Receipt</p>
                    <p className="text-xs text-muted-foreground mt-1">Receipt No: RCP-{Date.now()}</p>
                  </div>

                  {/* Student Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Student Name</Label>
                      <p className="font-medium">{selectedStudent.name}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Roll Number</Label>
                      <p className="font-medium">{selectedStudent.rollNo}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Class/Section</Label>
                      <p className="font-medium">{selectedStudent.class} - {selectedStudent.section}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Date</Label>
                      <p className="font-medium">{new Date().toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="border rounded-lg p-4 bg-muted/50">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Fee</span>
                        <span className="font-medium">₹{selectedStudent.totalFee?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount Paid</span>
                        <span className="font-medium text-success">₹{selectedStudent.paidAmount?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="font-medium">Remaining Balance</span>
                        <span className="font-bold text-destructive">₹{selectedStudent.pendingAmount?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="text-center text-xs text-muted-foreground border-t pt-4">
                    <p>This is a computer-generated receipt and does not require a signature.</p>
                    <p className="mt-1">For any queries, contact: fees@sch.edu.in | +91 1234567890</p>
                  </div>
                </div>
              )}

              <DialogFooter>
                <Button variant="outline" onClick={() => setReceiptDialogOpen(false)}>
                  Close
                </Button>
                <Button onClick={handlePrintReceipt}>
                  <Printer className="h-4 w-4 mr-2" />
                  Print Receipt
                </Button>
                <Button onClick={() => toast.success("Receipt downloaded!")}>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </ModuleWrapper>
    </AdminLayout>
  );
}