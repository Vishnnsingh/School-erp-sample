import { Download, Printer, Mail, X, Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { toast } from "sonner";

interface PDFPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studentData: {
    name: string;
    rollNo: string;
    class: string;
    section: string;
    examName: string;
    examDate: string;
    subjects: Array<{
      name: string;
      maxMarks: number;
      obtained: number;
      grade: string;
    }>;
    totalMarks: number;
    totalObtained: number;
    percentage: number;
    grade: string;
    rank: number;
    attendance: number;
  };
}

export function PDFPreviewModal({ open, onOpenChange, studentData }: PDFPreviewModalProps) {
  const handleDownload = () => {
    toast.success("Report card downloaded successfully");
    // Simulate PDF download
  };

  const handlePrint = () => {
    toast.success("Printing report card...");
    window.print();
  };

  const handleEmail = () => {
    toast.success("Report card sent to parent's email");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" aria-describedby="pdf-preview-description">
        <DialogHeader>
          <DialogTitle>Report Card Preview</DialogTitle>
          <DialogDescription id="pdf-preview-description">
            Preview and download student report card
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="preview" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="space-y-4">
            {/* PDF Preview */}
            <div className="border-2 rounded-lg p-8 bg-white dark:bg-gray-900 text-black dark:text-white">
              {/* Header */}
              <div className="text-center border-b-2 border-primary pb-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">SE</span>
                  </div>
                  <div className="flex-1 mx-4">
                    <h1 className="text-2xl font-bold text-primary">SCHOOL ECOSYSTEM</h1>
                    <p className="text-sm text-muted-foreground">123 Education Street, Mumbai - 400001</p>
                    <p className="text-sm text-muted-foreground">Tel: +91 22 1234 5678 | www.schoolecosystem.edu</p>
                  </div>
                  <div className="w-16 h-16 bg-muted rounded"></div>
                </div>
                <h2 className="text-xl font-bold">REPORT CARD</h2>
                <p className="text-sm text-muted-foreground">Academic Year 2025-2026</p>
              </div>

              {/* Student Information */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <div className="flex">
                    <span className="font-semibold w-32">Student Name:</span>
                    <span>{studentData.name}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-32">Roll Number:</span>
                    <span>{studentData.rollNo}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-32">Class:</span>
                    <span>{studentData.class} - {studentData.section}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex">
                    <span className="font-semibold w-32">Exam:</span>
                    <span>{studentData.examName}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-32">Date:</span>
                    <span>{new Date(studentData.examDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-32">Attendance:</span>
                    <span>{studentData.attendance}%</span>
                  </div>
                </div>
              </div>

              {/* Marks Table */}
              <div className="border rounded-lg overflow-hidden mb-6">
                <table className="w-full">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="p-3 text-left">Subject</th>
                      <th className="p-3 text-center">Max Marks</th>
                      <th className="p-3 text-center">Marks Obtained</th>
                      <th className="p-3 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentData.subjects.map((subject, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-3">{subject.name}</td>
                        <td className="p-3 text-center">{subject.maxMarks}</td>
                        <td className="p-3 text-center font-semibold">{subject.obtained}</td>
                        <td className="p-3 text-center">
                          <Badge className="bg-primary">{subject.grade}</Badge>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-muted font-bold">
                      <td className="p-3">TOTAL</td>
                      <td className="p-3 text-center">{studentData.totalMarks}</td>
                      <td className="p-3 text-center">{studentData.totalObtained}</td>
                      <td className="p-3 text-center">
                        <Badge className="bg-success">{studentData.grade}</Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Performance Summary */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Percentage</div>
                  <div className="text-2xl font-bold text-primary">{studentData.percentage}%</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Grade</div>
                  <div className="text-2xl font-bold text-success">{studentData.grade}</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-sm text-muted-foreground mb-1">Class Rank</div>
                  <div className="text-2xl font-bold text-warning">#{studentData.rank}</div>
                </div>
              </div>

              {/* Grade Scale */}
              <div className="border rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-3">Grading Scale:</h3>
                <div className="grid grid-cols-6 gap-2 text-sm">
                  <div className="text-center">
                    <div className="font-semibold">A+</div>
                    <div className="text-muted-foreground">90-100</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">A</div>
                    <div className="text-muted-foreground">80-89</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">B+</div>
                    <div className="text-muted-foreground">70-79</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">B</div>
                    <div className="text-muted-foreground">60-69</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">C</div>
                    <div className="text-muted-foreground">50-59</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">D</div>
                    <div className="text-muted-foreground">&lt;50</div>
                  </div>
                </div>
              </div>

              {/* Remarks */}
              <div className="border rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-2">Class Teacher's Remarks:</h3>
                <p className="text-sm text-muted-foreground italic">
                  Excellent performance! Keep up the good work and maintain consistency.
                </p>
              </div>

              {/* Signatures */}
              <div className="grid grid-cols-3 gap-8 pt-6 border-t">
                <div className="text-center">
                  <div className="border-t border-foreground pt-2 mt-12">Class Teacher</div>
                </div>
                <div className="text-center">
                  <div className="border-t border-foreground pt-2 mt-12">Parent's Signature</div>
                </div>
                <div className="text-center">
                  <div className="border-t border-foreground pt-2 mt-12">Principal</div>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center mt-6 pt-4 border-t text-xs text-muted-foreground">
                <p>This is a computer-generated report card. No signature is required.</p>
                <p className="mt-1">Generated on {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-3">Template Options</h3>
                <div className="grid grid-cols-3 gap-4">
                  <button className="border-2 border-primary rounded-lg p-4 text-center hover:bg-primary/5">
                    <div className="font-semibold">Classic</div>
                    <div className="text-xs text-muted-foreground">Traditional layout</div>
                  </button>
                  <button className="border rounded-lg p-4 text-center hover:bg-muted">
                    <div className="font-semibold">Modern</div>
                    <div className="text-xs text-muted-foreground">Contemporary design</div>
                  </button>
                  <button className="border rounded-lg p-4 text-center hover:bg-muted">
                    <div className="font-semibold">Minimal</div>
                    <div className="text-xs text-muted-foreground">Clean & simple</div>
                  </button>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-3">Include Options</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">School Logo</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Student Photo</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Attendance</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Class Rank</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Teacher's Remarks</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">QR Code (Verification)</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Digital Signature</span>
                  </label>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-3">Paper Size</h3>
                <div className="grid grid-cols-3 gap-2">
                  <button className="border-2 border-primary rounded p-2 text-sm hover:bg-primary/5">A4</button>
                  <button className="border rounded p-2 text-sm hover:bg-muted">Letter</button>
                  <button className="border rounded p-2 text-sm hover:bg-muted">Legal</button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button variant="outline" onClick={handleEmail}>
            <Mail className="h-4 w-4 mr-2" />
            Email to Parent
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
