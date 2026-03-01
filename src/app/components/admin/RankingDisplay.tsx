import { Trophy, TrendingUp, TrendingDown, Minus, Info } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Progress } from "../ui/progress";

interface RankingDisplayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  examData: {
    name: string;
    class: string;
    totalStudents: number;
  };
}

export function RankingDisplay({ open, onOpenChange, examData }: RankingDisplayProps) {
  const rankings = [
    {
      rank: 1,
      previousRank: 2,
      name: "Aarav Sharma",
      rollNo: "12A01",
      totalMarks: 600,
      obtained: 585,
      percentage: 97.5,
      grade: "A+",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      rank: 2,
      previousRank: 1,
      name: "Diya Patel",
      rollNo: "12A02",
      totalMarks: 600,
      obtained: 582,
      percentage: 97.0,
      grade: "A+",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      rank: 3,
      previousRank: 4,
      name: "Rohan Kumar",
      rollNo: "12A03",
      totalMarks: 600,
      obtained: 576,
      percentage: 96.0,
      grade: "A+",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    {
      rank: 4,
      previousRank: 3,
      name: "Ananya Singh",
      rollNo: "12A04",
      totalMarks: 600,
      obtained: 570,
      percentage: 95.0,
      grade: "A+",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    {
      rank: 5,
      previousRank: 5,
      name: "Ishaan Verma",
      rollNo: "12A05",
      totalMarks: 600,
      obtained: 564,
      percentage: 94.0,
      grade: "A+",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    }
  ];

  const subjectRankings = [
    { subject: "Mathematics", topper: "Aarav Sharma", marks: 98, average: 82 },
    { subject: "Physics", topper: "Diya Patel", marks: 97, average: 80 },
    { subject: "Chemistry", topper: "Rohan Kumar", marks: 96, average: 78 },
    { subject: "English", topper: "Ananya Singh", marks: 95, average: 85 },
    { subject: "Computer Science", topper: "Ishaan Verma", marks: 99, average: 88 }
  ];

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-yellow-500";
    if (rank === 2) return "bg-gray-400";
    if (rank === 3) return "bg-orange-600";
    return "bg-blue-500";
  };

  const getRankMovement = (currentRank: number, previousRank: number) => {
    if (currentRank < previousRank) {
      return <TrendingUp className="h-4 w-4 text-green-600" />;
    } else if (currentRank > previousRank) {
      return <TrendingDown className="h-4 w-4 text-red-600" />;
    }
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto" aria-describedby="ranking-description">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Class Rankings - {examData.name}
          </DialogTitle>
          <DialogDescription id="ranking-description">
            Complete ranking details for {examData.class} ({examData.totalStudents} students)
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="overall" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="subject">Subject-wise</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="logic">Ranking Logic</TabsTrigger>
          </TabsList>

          {/* Overall Rankings Tab */}
          <TabsContent value="overall" className="space-y-6">
            {/* Top 3 Podium */}
            <div className="grid grid-cols-3 gap-4">
              {rankings.slice(0, 3).map((student) => (
                <Card key={student.rank} className={`border-2 ${
                  student.rank === 1 ? "border-yellow-500 shadow-lg" :
                  student.rank === 2 ? "border-gray-400" :
                  "border-orange-600"
                }`}>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="relative inline-block mb-4">
                        <img
                          src={student.image}
                          alt={student.name}
                          className="w-20 h-20 rounded-full object-cover mx-auto"
                        />
                        <div className={`absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${getRankBadgeColor(student.rank)}`}>
                          {student.rank}
                        </div>
                      </div>
                      <h3 className="font-bold text-lg mb-1">{student.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{student.rollNo}</p>
                      <div className="text-3xl font-bold text-primary mb-1">{student.percentage}%</div>
                      <Badge className={getRankBadgeColor(student.rank)}>{student.grade}</Badge>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">Previous: #{student.previousRank}</span>
                        {getRankMovement(student.rank, student.previousRank)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Complete Rankings Table */}
            <Card>
              <CardHeader>
                <CardTitle>Complete Rankings</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Movement</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Marks</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Percentile</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rankings.map((student) => (
                      <TableRow key={student.rank}>
                        <TableCell>
                          <Badge className={getRankBadgeColor(student.rank)}>
                            #{student.rank}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getRankMovement(student.rank, student.previousRank)}
                            <span className="text-xs text-muted-foreground">
                              {student.rank < student.previousRank ? `+${student.previousRank - student.rank}` :
                               student.rank > student.previousRank ? `-${student.rank - student.previousRank}` :
                               "0"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img src={student.image} alt={student.name} className="w-8 h-8 rounded-full object-cover" />
                            <span className="font-medium">{student.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{student.rollNo}</TableCell>
                        <TableCell>
                          <span className="font-semibold">{student.obtained}</span>
                          <span className="text-muted-foreground">/{student.totalMarks}</span>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-primary">{student.percentage}%</span>
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-success">{student.grade}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{(100 - (student.rank / examData.totalStudents * 100)).toFixed(1)}th</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subject-wise Rankings Tab */}
          <TabsContent value="subject" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Subject Toppers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Topper</TableHead>
                      <TableHead>Highest Marks</TableHead>
                      <TableHead>Class Average</TableHead>
                      <TableHead>Performance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjectRankings.map((subject, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{subject.subject}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Trophy className="h-4 w-4 text-yellow-500" />
                            {subject.topper}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-success">{subject.marks}/100</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-muted-foreground">{subject.average}/100</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={subject.average} className="w-24" />
                            <span className="text-xs">{subject.average}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="statistics" className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-1">97.5%</div>
                    <div className="text-sm text-muted-foreground">Highest Percentage</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-warning mb-1">85.2%</div>
                    <div className="text-sm text-muted-foreground">Class Average</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success mb-1">95%</div>
                    <div className="text-sm text-muted-foreground">Pass Percentage</div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-muted-foreground mb-1">12.3%</div>
                    <div className="text-sm text-muted-foreground">Std. Deviation</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Rank Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Top 10% (Rank 1-5)</span>
                      <span>5 students</span>
                    </div>
                    <Progress value={10} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Top 25% (Rank 6-12)</span>
                      <span>7 students</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Top 50% (Rank 13-25)</span>
                      <span>13 students</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Bottom 50% (Rank 26-50)</span>
                      <span>25 students</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ranking Logic Tab */}
          <TabsContent value="logic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  How Rankings are Calculated
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Primary Criteria</h3>
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-primary">1.</span>
                      <div>
                        <div className="font-medium">Total Marks Obtained</div>
                        <div className="text-sm text-muted-foreground">Students are ranked based on total marks obtained across all subjects</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Tie-Breaking Rules</h3>
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-primary">1.</span>
                      <div>
                        <div className="font-medium">Mathematics Marks</div>
                        <div className="text-sm text-muted-foreground">If total marks are equal, student with higher Mathematics marks gets better rank</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-primary">2.</span>
                      <div>
                        <div className="font-medium">Science Marks</div>
                        <div className="text-sm text-muted-foreground">If still tied, student with higher Science marks gets better rank</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-primary">3.</span>
                      <div>
                        <div className="font-medium">Roll Number</div>
                        <div className="text-sm text-muted-foreground">If still tied, student with lower roll number gets better rank</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Grade Assignment</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><span className="font-semibold">A+:</span> 90% and above</div>
                      <div><span className="font-semibold">A:</span> 80% - 89%</div>
                      <div><span className="font-semibold">B+:</span> 70% - 79%</div>
                      <div><span className="font-semibold">B:</span> 60% - 69%</div>
                      <div><span className="font-semibold">C:</span> 50% - 59%</div>
                      <div><span className="font-semibold">D:</span> Below 50% (Fail)</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Percentile Calculation</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm text-muted-foreground">
                      Percentile = ((Total Students - Your Rank + 1) / Total Students) × 100
                    </div>
                    <div className="text-sm mt-2">
                      <strong>Example:</strong> Rank 5 out of 50 students = ((50 - 5 + 1) / 50) × 100 = 92nd percentile
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
