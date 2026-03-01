import { useState } from "react";
import {
  Download,
  Printer,
  Trophy,
  TrendingUp,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Progress } from "../../components/ui/progress";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { toast } from "sonner";

export default function ReportCard() {
  const [showPrintLayout, setShowPrintLayout] = useState(false);

  const studentInfo = {
    name: "Aarav Sharma",
    rollNo: "12A01",
    class: "12th",
    section: "A",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    fatherName: "Mr. Rajesh Sharma",
    motherName: "Mrs. Priya Sharma",
    dob: "2008-05-15",
    admissionNo: "SCH/2020/001"
  };

  const examDetails = {
    examName: "First Terminal Examination",
    academicYear: "2026-27",
    term: "Term 1",
    date: "March 2026"
  };

  const subjects = [
    {
      name: "English",
      theoryMax: 80,
      theoryObt: 72,
      practicalMax: 20,
      practicalObt: 18,
      total: 90,
      grade: "A+",
      remarks: "Excellent"
    },
    {
      name: "Mathematics",
      theoryMax: 80,
      theoryObt: 76,
      practicalMax: 20,
      practicalObt: 19,
      total: 95,
      grade: "A+",
      remarks: "Outstanding"
    },
    {
      name: "Physics",
      theoryMax: 70,
      theoryObt: 65,
      practicalMax: 30,
      practicalObt: 27,
      total: 92,
      grade: "A+",
      remarks: "Excellent"
    },
    {
      name: "Chemistry",
      theoryMax: 70,
      theoryObt: 62,
      practicalMax: 30,
      practicalObt: 25,
      total: 87,
      grade: "A",
      remarks: "Very Good"
    },
    {
      name: "Computer Science",
      theoryMax: 70,
      theoryObt: 68,
      practicalMax: 30,
      practicalObt: 28,
      total: 96,
      grade: "A+",
      remarks: "Outstanding"
    },
    {
      name: "Physical Education",
      theoryMax: 0,
      theoryObt: 0,
      practicalMax: 100,
      practicalObt: 92,
      total: 92,
      grade: "A+",
      remarks: "Excellent"
    }
  ];

  const totalMarks = subjects.reduce((sum, subject) => sum + (subject.theoryMax + subject.practicalMax), 0);
  const obtainedMarks = subjects.reduce((sum, subject) => sum + subject.total, 0);
  const percentage = ((obtainedMarks / totalMarks) * 100).toFixed(2);

  const rankInfo = {
    classRank: 1,
    totalStudents: 45,
    sectionRank: 1,
    gradePoint: 9.5,
    result: "PASS"
  };

  const yearlyComparison = [
    { year: "2023", percentage: 85.5 },
    { year: "2024", percentage: 88.2 },
    { year: "2025", percentage: 92.1 },
    { year: "2026", percentage: parseFloat(percentage) }
  ];

  const subjectBreakdown = subjects.map(subject => ({
    subject: subject.name,
    percentage: ((subject.total / (subject.theoryMax + subject.practicalMax)) * 100).toFixed(1)
  }));

  const handleDownloadPDF = () => {
    toast.success("Downloading report card as PDF...");
  };

  const handlePrint = () => {
    setShowPrintLayout(true);
    setTimeout(() => {
      window.print();
      setShowPrintLayout(false);
    }, 100);
  };

  if (showPrintLayout) {
    return (
      <div className="bg-white p-8 max-w-4xl mx-auto print:p-0">
        {/* Print Header */}
        <div className="text-center border-b-2 border-primary pb-6 mb-6">
          <h1 className="text-3xl font-bold text-primary mb-2">SCH - School Digital Ecosystem</h1>
          <p className="text-sm text-muted-foreground">123 Education Street, Knowledge City - 110001</p>
          <p className="text-sm text-muted-foreground">Phone: +91 1234567890 | Email: info@sch.edu.in</p>
          <h2 className="text-xl font-bold mt-4">REPORT CARD</h2>
          <p className="text-sm text-muted-foreground">{examDetails.academicYear} - {examDetails.term}</p>
        </div>

        {/* Student Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="space-y-2">
            <div className="flex">
              <span className="font-semibold w-40">Student Name:</span>
              <span>{studentInfo.name}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-40">Roll Number:</span>
              <span>{studentInfo.rollNo}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-40">Class/Section:</span>
              <span>{studentInfo.class} - {studentInfo.section}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex">
              <span className="font-semibold w-40">Father's Name:</span>
              <span>{studentInfo.fatherName}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-40">Mother's Name:</span>
              <span>{studentInfo.motherName}</span>
            </div>
            <div className="flex">
              <span className="font-semibold w-40">Admission No:</span>
              <span>{studentInfo.admissionNo}</span>
            </div>
          </div>
        </div>

        {/* Marks Table */}
        <table className="w-full border-collapse border mb-6">
          <thead>
            <tr className="bg-primary text-white">
              <th className="border p-2">Subject</th>
              <th className="border p-2">Theory Max</th>
              <th className="border p-2">Theory Obt</th>
              <th className="border p-2">Practical Max</th>
              <th className="border p-2">Practical Obt</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Grade</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject, index) => (
              <tr key={index}>
                <td className="border p-2">{subject.name}</td>
                <td className="border p-2 text-center">{subject.theoryMax || "-"}</td>
                <td className="border p-2 text-center">{subject.theoryObt || "-"}</td>
                <td className="border p-2 text-center">{subject.practicalMax || "-"}</td>
                <td className="border p-2 text-center">{subject.practicalObt || "-"}</td>
                <td className="border p-2 text-center font-bold">{subject.total}</td>
                <td className="border p-2 text-center font-bold">{subject.grade}</td>
              </tr>
            ))}
            <tr className="bg-muted font-bold">
              <td className="border p-2">TOTAL</td>
              <td className="border p-2 text-center" colSpan={4}>{totalMarks}</td>
              <td className="border p-2 text-center">{obtainedMarks}</td>
              <td className="border p-2 text-center">-</td>
            </tr>
          </tbody>
        </table>

        {/* Results */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="space-y-2">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Percentage:</span>
              <span className="font-bold">{percentage}%</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Grade Point:</span>
              <span className="font-bold">{rankInfo.gradePoint}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Result:</span>
              <span className="font-bold text-success">{rankInfo.result}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Class Rank:</span>
              <span className="font-bold">{rankInfo.classRank} / {rankInfo.totalStudents}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Section Rank:</span>
              <span className="font-bold">{rankInfo.sectionRank}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="grid grid-cols-2 gap-20 mt-12 pt-6 border-t">
          <div className="text-center">
            <div className="border-t border-black inline-block px-8">
              <p className="text-sm mt-2">Class Teacher</p>
            </div>
          </div>
          <div className="text-center">
            <div className="border-t border-black inline-block px-8">
              <p className="text-sm mt-2">Principal</p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          This is a computer-generated document. No signature is required.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">My Report Card</h1>
              <p className="text-white/90">{examDetails.examName}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="secondary" onClick={handleDownloadPDF}>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              <Button variant="secondary" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-6">
        {/* Student Profile Card */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted">
                  <img src={studentInfo.photo} alt={studentInfo.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">{studentInfo.name}</h2>
                  <p className="text-muted-foreground mb-3">
                    {studentInfo.rollNo} | Class {studentInfo.class} - {studentInfo.section}
                  </p>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-muted-foreground" />
                      <span>{examDetails.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rank Display */}
              <div className="text-right">
                <div className="inline-flex items-center space-x-2 bg-warning/10 px-4 py-2 rounded-lg border border-warning/20">
                  <Trophy className="h-8 w-8 text-warning" />
                  <div>
                    <p className="text-sm text-muted-foreground">Class Rank</p>
                    <p className="text-3xl font-bold text-warning">#1</p>
                    <p className="text-xs text-muted-foreground">out of {rankInfo.totalStudents}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Percentage</p>
                  <p className="text-3xl font-bold text-accent">{percentage}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Grade Point</p>
                  <p className="text-3xl font-bold text-success">{rankInfo.gradePoint}</p>
                </div>
                <Award className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Marks</p>
                  <p className="text-3xl font-bold">{obtainedMarks}/{totalMarks}</p>
                </div>
                <BookOpen className="h-8 w-8 text-chart-1" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Result</p>
                  <Badge className="bg-success text-lg px-3 py-1">{rankInfo.result}</Badge>
                </div>
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subject Breakdown */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Subject-wise Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead className="text-center">Theory</TableHead>
                  <TableHead className="text-center">Practical</TableHead>
                  <TableHead className="text-center">Total Marks</TableHead>
                  <TableHead className="text-center">Percentage</TableHead>
                  <TableHead className="text-center">Grade</TableHead>
                  <TableHead>Remarks</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjects.map((subject, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{subject.name}</TableCell>
                    <TableCell className="text-center">
                      {subject.theoryMax > 0 ? `${subject.theoryObt}/${subject.theoryMax}` : "-"}
                    </TableCell>
                    <TableCell className="text-center">
                      {subject.practicalMax > 0 ? `${subject.practicalObt}/${subject.practicalMax}` : "-"}
                    </TableCell>
                    <TableCell className="text-center font-bold">
                      {subject.total}/{subject.theoryMax + subject.practicalMax}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <Progress 
                          value={(subject.total / (subject.theoryMax + subject.practicalMax)) * 100}
                          className="w-16 h-2"
                        />
                        <span className="text-sm font-medium">
                          {((subject.total / (subject.theoryMax + subject.practicalMax)) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className={
                        subject.grade.includes("A+") ? "bg-success" :
                        subject.grade.includes("A") ? "bg-chart-1" :
                        "bg-warning"
                      }>
                        {subject.grade}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{subject.remarks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Progress Graphs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Yearly Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Year-wise Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={yearlyComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis domain={[70, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="percentage" 
                    stroke="#06B6D4" 
                    strokeWidth={3}
                    name="Percentage"
                    dot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Subject-wise Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" angle={-45} textAnchor="end" height={100} />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="percentage" fill="#06B6D4" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Radar Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Performance Radar</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={subjectBreakdown}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar 
                    name="Your Performance" 
                    dataKey="percentage" 
                    stroke="#06B6D4" 
                    fill="#06B6D4" 
                    fillOpacity={0.6} 
                  />
                  <Tooltip />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Remarks Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Teacher's Remarks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm italic">
                  "Aarav has shown exceptional performance throughout the term. His dedication to studies and 
                  consistent hard work is commendable. He actively participates in class discussions and demonstrates 
                  a strong grasp of all subjects. Keep up the excellent work!"
                </p>
                <p className="text-sm text-muted-foreground mt-2 text-right">- Class Teacher</p>
              </div>

              <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                <p className="text-sm italic">
                  "Outstanding performance! Aarav is a role model for other students. His discipline, focus, and 
                  academic excellence are truly exemplary. We wish him continued success in his future endeavors."
                </p>
                <p className="text-sm text-muted-foreground mt-2 text-right">- Principal</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
