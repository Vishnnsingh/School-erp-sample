import { motion } from "motion/react";
import { toast } from "sonner";
import { ModuleWrapper } from "../../components/ModuleWrapper";
import { useModuleStates } from "../../hooks/useModuleStates";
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
  BookOpen,
  Search,
  Plus,
  Edit,
  Trash2,
  BookMarked,
  Users,
  Clock,
  TrendingUp,
  Barcode,
  Download,
  Upload,
  Calendar,
  AlertCircle,
  CheckCircle,
  Filter,
  Star,
  Eye,
} from "lucide-react";

interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  publisher: string;
  yearPublished: number;
  quantity: number;
  available: number;
  location: string;
  price: number;
  rating: number;
  coverImage?: string;
}

interface Circulation {
  id: string;
  bookId: string;
  bookTitle: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  status: "issued" | "returned" | "overdue";
  fine: number;
}

const mockBooks: Book[] = [
  {
    id: "1",
    isbn: "978-3-16-148410-0",
    title: "Mathematics for Class 10",
    author: "R.D. Sharma",
    category: "Textbook",
    publisher: "Dhanpat Rai",
    yearPublished: 2024,
    quantity: 50,
    available: 35,
    location: "Shelf A-12",
    price: 450,
    rating: 4.5,
  },
  {
    id: "2",
    isbn: "978-0-13-468599-1",
    title: "Physics Concepts",
    author: "H.C. Verma",
    category: "Textbook",
    publisher: "Bharati Bhawan",
    yearPublished: 2023,
    quantity: 40,
    available: 28,
    location: "Shelf B-08",
    price: 520,
    rating: 4.8,
  },
  {
    id: "3",
    isbn: "978-0-545-01022-1",
    title: "Harry Potter and the Deathly Hallows",
    author: "J.K. Rowling",
    category: "Fiction",
    publisher: "Scholastic",
    yearPublished: 2007,
    quantity: 15,
    available: 8,
    location: "Shelf F-03",
    price: 350,
    rating: 4.9,
  },
  {
    id: "4",
    isbn: "978-0-06-112008-4",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Fiction",
    publisher: "HarperCollins",
    yearPublished: 1960,
    quantity: 20,
    available: 18,
    location: "Shelf F-05",
    price: 299,
    rating: 4.7,
  },
  {
    id: "5",
    isbn: "978-0-7432-7356-5",
    title: "The Da Vinci Code",
    author: "Dan Brown",
    category: "Mystery",
    publisher: "Doubleday",
    yearPublished: 2003,
    quantity: 12,
    available: 9,
    location: "Shelf M-02",
    price: 399,
    rating: 4.3,
  },
];

const mockCirculations: Circulation[] = [
  {
    id: "1",
    bookId: "1",
    bookTitle: "Mathematics for Class 10",
    studentId: "STU001",
    studentName: "Rahul Sharma",
    studentClass: "10-A",
    issueDate: "2026-02-15",
    dueDate: "2026-03-01",
    status: "issued",
    fine: 0,
  },
  {
    id: "2",
    bookId: "3",
    bookTitle: "Harry Potter and the Deathly Hallows",
    studentId: "STU002",
    studentName: "Priya Patel",
    studentClass: "9-B",
    issueDate: "2026-02-10",
    dueDate: "2026-02-24",
    status: "overdue",
    fine: 40,
  },
  {
    id: "3",
    bookId: "2",
    bookTitle: "Physics Concepts",
    studentId: "STU003",
    studentName: "Amit Kumar",
    studentClass: "11-A",
    issueDate: "2026-02-01",
    dueDate: "2026-02-15",
    returnDate: "2026-02-14",
    status: "returned",
    fine: 0,
  },
];

export default function Library() {
  const { isLoading, error, hasPermission } = useModuleStates();
  const [books, setBooks] = useState(mockBooks);
  const [circulations, setCirculations] = useState(mockCirculations);
  const [activeTab, setActiveTab] = useState("catalog");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [addBookOpen, setAddBookOpen] = useState(false);
  const [issueBookOpen, setIssueBookOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [bookDetailsOpen, setBookDetailsOpen] = useState(false);

  const [newBook, setNewBook] = useState({
    isbn: "",
    title: "",
    author: "",
    category: "",
    publisher: "",
    yearPublished: 2026,
    quantity: 1,
    location: "",
    price: 0,
  });

  const [issueForm, setIssueForm] = useState({
    bookId: "",
    studentId: "",
    studentName: "",
    studentClass: "",
    dueDate: "",
  });

  const categories = ["All", "Textbook", "Fiction", "Non-Fiction", "Reference", "Mystery", "Science", "Biography"];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      searchQuery === "" ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);

    const matchesCategory = filterCategory === "all" || filterCategory === "All" || book.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const issuedBooks = circulations.filter((c) => c.status === "issued");
  const overdueBooks = circulations.filter((c) => c.status === "overdue");
  const totalFines = circulations.reduce((sum, c) => sum + c.fine, 0);

  const handleAddBook = () => {
    if (!newBook.title || !newBook.author || !newBook.isbn) {
      toast.error("Please fill all required fields");
      return;
    }

    const book: Book = {
      id: Date.now().toString(),
      ...newBook,
      available: newBook.quantity,
      rating: 0,
    };

    setBooks([...books, book]);
    setAddBookOpen(false);
    setNewBook({
      isbn: "",
      title: "",
      author: "",
      category: "",
      publisher: "",
      yearPublished: 2026,
      quantity: 1,
      location: "",
      price: 0,
    });
    toast.success("Book added successfully");
  };

  const handleIssueBook = () => {
    if (!issueForm.bookId || !issueForm.studentId || !issueForm.dueDate) {
      toast.error("Please fill all required fields");
      return;
    }

    const book = books.find((b) => b.id === issueForm.bookId);
    if (!book || book.available === 0) {
      toast.error("Book not available");
      return;
    }

    const circulation: Circulation = {
      id: Date.now().toString(),
      bookTitle: book.title,
      issueDate: new Date().toISOString().split("T")[0],
      status: "issued",
      fine: 0,
      ...issueForm,
    };

    setCirculations([circulation, ...circulations]);
    setBooks(
      books.map((b) =>
        b.id === issueForm.bookId ? { ...b, available: b.available - 1 } : b
      )
    );

    setIssueBookOpen(false);
    setIssueForm({
      bookId: "",
      studentId: "",
      studentName: "",
      studentClass: "",
      dueDate: "",
    });
    toast.success("Book issued successfully");
  };

  const handleReturnBook = (circulationId: string) => {
    const circulation = circulations.find((c) => c.id === circulationId);
    if (!circulation) return;

    setCirculations(
      circulations.map((c) =>
        c.id === circulationId
          ? { ...c, status: "returned" as const, returnDate: new Date().toISOString().split("T")[0] }
          : c
      )
    );

    setBooks(
      books.map((b) =>
        b.id === circulation.bookId ? { ...b, available: b.available + 1 } : b
      )
    );

    toast.success("Book returned successfully");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "issued":
        return <Badge className="bg-blue-100 text-blue-700">Issued</Badge>;
      case "returned":
        return <Badge className="bg-green-100 text-green-700">Returned</Badge>;
      case "overdue":
        return <Badge className="bg-red-100 text-red-700">Overdue</Badge>;
      default:
        return null;
    }
  };

  const openBookDetails = (book: Book) => {
    setSelectedBook(book);
    setBookDetailsOpen(true);
  };

  return (
    <ModuleWrapper
      isLoading={isLoading}
      error={error}
      hasPermission={hasPermission}
      title="Library Management"
      description="Manage books, circulation, and inventory"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Library Management</h1>
                <p className="text-muted-foreground">
                  Manage books, circulation, and inventory
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => toast.success("Books exported!")}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setAddBookOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Book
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
                  <p className="text-sm text-muted-foreground mb-1">Total Books</p>
                  <p className="text-2xl font-bold">
                    {books.reduce((sum, book) => sum + book.quantity, 0)}
                  </p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Books Issued</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {issuedBooks.length}
                  </p>
                </div>
                <BookMarked className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Overdue</p>
                  <p className="text-2xl font-bold text-red-600">
                    {overdueBooks.length}
                  </p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Fines</p>
                  <p className="text-2xl font-bold text-green-600">₹{totalFines}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="catalog">Book Catalog</TabsTrigger>
            <TabsTrigger value="circulation">Circulation</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Book Catalog Tab */}
          <TabsContent value="catalog">
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by title, author, or ISBN..."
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
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Book Catalog ({filteredBooks.length} books)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ISBN</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Available</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBooks.map((book) => (
                      <TableRow key={book.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Barcode className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-xs">{book.isbn}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{book.category}</Badge>
                        </TableCell>
                        <TableCell>{book.location}</TableCell>
                        <TableCell>{book.quantity}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              book.available > 0
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }
                          >
                            {book.available}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openBookDetails(book)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setIssueForm({ ...issueForm, bookId: book.id });
                                setIssueBookOpen(true);
                              }}
                              disabled={book.available === 0}
                            >
                              <BookMarked className="h-4 w-4" />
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

          {/* Circulation Tab */}
          <TabsContent value="circulation">
            <div className="flex justify-end mb-6">
              <Button onClick={() => setIssueBookOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Issue Book
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Circulation Records</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Book</TableHead>
                      <TableHead>Issue Date</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Return Date</TableHead>
                      <TableHead>Fine</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {circulations.map((circulation) => (
                      <TableRow key={circulation.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{circulation.studentName}</p>
                            <p className="text-xs text-muted-foreground">
                              {circulation.studentId} • {circulation.studentClass}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{circulation.bookTitle}</TableCell>
                        <TableCell>{circulation.issueDate}</TableCell>
                        <TableCell>{circulation.dueDate}</TableCell>
                        <TableCell>
                          {circulation.returnDate || "-"}
                        </TableCell>
                        <TableCell>
                          {circulation.fine > 0 ? (
                            <span className="text-red-600 font-medium">
                              ₹{circulation.fine}
                            </span>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>{getStatusBadge(circulation.status)}</TableCell>
                        <TableCell>
                          {circulation.status === "issued" ||
                          circulation.status === "overdue" ? (
                            <Button
                              size="sm"
                              onClick={() => handleReturnBook(circulation.id)}
                            >
                              Return
                            </Button>
                          ) : (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Popular Books</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {books
                      .sort((a, b) => b.quantity - b.available - (a.quantity - a.available))
                      .slice(0, 5)
                      .map((book, index) => (
                        <div key={book.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium">{book.title}</p>
                              <p className="text-sm text-muted-foreground">{book.author}</p>
                            </div>
                          </div>
                          <Badge>{book.quantity - book.available} issued</Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {categories.slice(1).map((category) => {
                      const count = books.filter((b) => b.category === category).length;
                      const percentage = (count / books.length) * 100;
                      return (
                        <div key={category}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{category}</span>
                            <span className="text-sm text-muted-foreground">
                              {count} books ({percentage.toFixed(0)}%)
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Add Book Dialog */}
        <Dialog open={addBookOpen} onOpenChange={setAddBookOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Book</DialogTitle>
              <DialogDescription>
                Enter book details to add to the library catalog
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">ISBN *</label>
                <Input
                  placeholder="978-3-16-148410-0"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Title *</label>
                <Input
                  placeholder="Book title"
                  value={newBook.title}
                  onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Author *</label>
                <Input
                  placeholder="Author name"
                  value={newBook.author}
                  onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select
                  value={newBook.category}
                  onValueChange={(value) => setNewBook({ ...newBook, category: value })}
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
                <label className="text-sm font-medium mb-2 block">Publisher</label>
                <Input
                  placeholder="Publisher name"
                  value={newBook.publisher}
                  onChange={(e) => setNewBook({ ...newBook, publisher: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Year Published</label>
                <Input
                  type="number"
                  placeholder="2026"
                  value={newBook.yearPublished}
                  onChange={(e) =>
                    setNewBook({ ...newBook, yearPublished: parseInt(e.target.value) })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Quantity</label>
                <Input
                  type="number"
                  placeholder="1"
                  value={newBook.quantity}
                  onChange={(e) =>
                    setNewBook({ ...newBook, quantity: parseInt(e.target.value) })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Location</label>
                <Input
                  placeholder="Shelf A-12"
                  value={newBook.location}
                  onChange={(e) => setNewBook({ ...newBook, location: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Price (₹)</label>
                <Input
                  type="number"
                  placeholder="450"
                  value={newBook.price}
                  onChange={(e) =>
                    setNewBook({ ...newBook, price: parseFloat(e.target.value) })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddBookOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddBook}>Add Book</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Issue Book Dialog */}
        <Dialog open={issueBookOpen} onOpenChange={setIssueBookOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Issue Book</DialogTitle>
              <DialogDescription>
                Issue a book to a student
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Select Book *</label>
                <Select
                  value={issueForm.bookId}
                  onValueChange={(value) => setIssueForm({ ...issueForm, bookId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a book" />
                  </SelectTrigger>
                  <SelectContent>
                    {books
                      .filter((b) => b.available > 0)
                      .map((book) => (
                        <SelectItem key={book.id} value={book.id}>
                          {book.title} ({book.available} available)
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Student ID *</label>
                <Input
                  placeholder="STU001"
                  value={issueForm.studentId}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, studentId: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Student Name *</label>
                <Input
                  placeholder="Student name"
                  value={issueForm.studentName}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, studentName: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Class *</label>
                <Input
                  placeholder="10-A"
                  value={issueForm.studentClass}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, studentClass: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Due Date *</label>
                <Input
                  type="date"
                  value={issueForm.dueDate}
                  onChange={(e) =>
                    setIssueForm({ ...issueForm, dueDate: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIssueBookOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleIssueBook}>Issue Book</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Book Details Dialog */}
        <Dialog open={bookDetailsOpen} onOpenChange={setBookDetailsOpen}>
          <DialogContent className="max-w-2xl">
            {selectedBook && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedBook.title}</DialogTitle>
                  <DialogDescription>Complete book information</DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        ISBN
                      </h4>
                      <p className="font-mono">{selectedBook.isbn}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Author
                      </h4>
                      <p>{selectedBook.author}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Category
                      </h4>
                      <Badge variant="outline">{selectedBook.category}</Badge>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Publisher
                      </h4>
                      <p>{selectedBook.publisher}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Year Published
                      </h4>
                      <p>{selectedBook.yearPublished}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Location
                      </h4>
                      <p>{selectedBook.location}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Total Quantity
                      </h4>
                      <p className="text-2xl font-bold">{selectedBook.quantity}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Available
                      </h4>
                      <p className="text-2xl font-bold text-green-600">
                        {selectedBook.available}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Price
                      </h4>
                      <p className="text-lg font-semibold">₹{selectedBook.price}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                        Rating
                      </h4>
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{selectedBook.rating}</span>
                      </div>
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