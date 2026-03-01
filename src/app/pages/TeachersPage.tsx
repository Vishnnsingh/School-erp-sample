import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Users, Award, BookOpen, Mail, Phone, Search, Star, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

const departments = ["All", "Mathematics", "Science", "English", "Social Studies", "Languages", "Arts", "Sports"];

const teachers = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    designation: "Head of Mathematics Department",
    department: "Mathematics",
    qualification: "Ph.D. in Mathematics",
    experience: "20 years",
    email: "priya.sharma@school.edu",
    phone: "+91 98765 43210",
    subjects: ["Algebra", "Calculus", "Geometry"],
    achievements: ["National Award for Teaching Excellence", "Best Math Teacher 2024"],
    rating: 4.9
  },
  {
    id: 2,
    name: "Mr. Vikram Kumar",
    designation: "Senior Science Teacher",
    department: "Science",
    qualification: "M.Sc. in Physics",
    experience: "15 years",
    email: "vikram.kumar@school.edu",
    phone: "+91 98765 43211",
    subjects: ["Physics", "Chemistry", "General Science"],
    achievements: ["Science Fair Coordinator", "Best Innovator Award 2023"],
    rating: 4.8
  },
  {
    id: 3,
    name: "Ms. Anjali Patel",
    designation: "English Department Head",
    department: "English",
    qualification: "M.A. in English Literature",
    experience: "18 years",
    email: "anjali.patel@school.edu",
    phone: "+91 98765 43212",
    subjects: ["English Literature", "Grammar", "Creative Writing"],
    achievements: ["Published Author", "English Debate Champion Mentor"],
    rating: 4.9
  },
  {
    id: 4,
    name: "Mr. Rajesh Singh",
    designation: "Social Studies Teacher",
    department: "Social Studies",
    qualification: "M.A. in History",
    experience: "12 years",
    email: "rajesh.singh@school.edu",
    phone: "+91 98765 43213",
    subjects: ["History", "Geography", "Civics"],
    achievements: ["Heritage Walk Organizer", "Best Social Studies Teacher 2024"],
    rating: 4.7
  },
  {
    id: 5,
    name: "Mrs. Sunita Verma",
    designation: "Hindi Teacher",
    department: "Languages",
    qualification: "M.A. in Hindi",
    experience: "16 years",
    email: "sunita.verma@school.edu",
    phone: "+91 98765 43214",
    subjects: ["Hindi", "Sanskrit"],
    achievements: ["Poetry Competition Coordinator", "Language Excellence Award"],
    rating: 4.8
  },
  {
    id: 6,
    name: "Ms. Kavita Reddy",
    designation: "Art & Craft Teacher",
    department: "Arts",
    qualification: "BFA in Fine Arts",
    experience: "10 years",
    email: "kavita.reddy@school.edu",
    phone: "+91 98765 43215",
    subjects: ["Drawing", "Painting", "Craft"],
    achievements: ["Art Exhibition Curator", "Best Art Teacher 2023"],
    rating: 4.9
  },
  {
    id: 7,
    name: "Mr. Arun Desai",
    designation: "Physical Education Teacher",
    department: "Sports",
    qualification: "B.P.Ed",
    experience: "14 years",
    email: "arun.desai@school.edu",
    phone: "+91 98765 43216",
    subjects: ["Physical Education", "Yoga", "Athletics"],
    achievements: ["State Level Sports Coach", "Best Sports Teacher 2024"],
    rating: 4.8
  },
  {
    id: 8,
    name: "Dr. Meera Joshi",
    designation: "Biology Teacher",
    department: "Science",
    qualification: "Ph.D. in Botany",
    experience: "13 years",
    email: "meera.joshi@school.edu",
    phone: "+91 98765 43217",
    subjects: ["Biology", "Environmental Science"],
    achievements: ["Research Scholar", "Science Olympiad Coach"],
    rating: 4.9
  },
];

export default function TeachersPage() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTeachers = teachers.filter(teacher => {
    const matchesDepartment = selectedDepartment === "All" || teacher.department === selectedDepartment;
    const matchesSearch = searchQuery === "" || 
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDepartment && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Users className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Faculty</h1>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Meet our dedicated team of experienced educators committed to excellence
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search teachers or subjects..."
                className="pl-12 py-6 text-lg bg-white dark:bg-gray-800"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Department Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {departments.map((dept) => (
            <Button
              key={dept}
              variant={selectedDepartment === dept ? "default" : "outline"}
              onClick={() => setSelectedDepartment(dept)}
            >
              {dept}
            </Button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 mx-auto mb-3 text-primary" />
              <h3 className="text-3xl font-bold mb-1">{teachers.length}+</h3>
              <p className="text-muted-foreground">Expert Teachers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-12 w-12 mx-auto mb-3 text-yellow-500" />
              <h3 className="text-3xl font-bold mb-1">15+</h3>
              <p className="text-muted-foreground">Years Avg Experience</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <GraduationCap className="h-12 w-12 mx-auto mb-3 text-purple-500" />
              <h3 className="text-3xl font-bold mb-1">100%</h3>
              <p className="text-muted-foreground">Post Graduates</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Star className="h-12 w-12 mx-auto mb-3 text-orange-500" />
              <h3 className="text-3xl font-bold mb-1">4.8</h3>
              <p className="text-muted-foreground">Average Rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  {/* Profile Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-2xl font-bold flex-shrink-0">
                      {teacher.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg mb-1 truncate">{teacher.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{teacher.designation}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(teacher.rating)
                                ? "fill-yellow-500 text-yellow-500"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-sm ml-1">({teacher.rating})</span>
                      </div>
                    </div>
                  </div>

                  {/* Department Badge */}
                  <Badge className="mb-4">{teacher.department}</Badge>

                  {/* Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2 text-sm">
                      <GraduationCap className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{teacher.qualification}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Award className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{teacher.experience} of experience</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <BookOpen className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{teacher.subjects.join(", ")}</span>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Achievements:</p>
                    <ul className="space-y-1">
                      {teacher.achievements.slice(0, 2).map((achievement, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-0.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact */}
                  <div className="space-y-2 pt-4 border-t">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      <span className="truncate text-xs">{teacher.email}</span>
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Phone className="h-4 w-4 mr-2" />
                      <span className="text-xs">{teacher.phone}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTeachers.length === 0 && (
          <Card className="p-12 text-center">
            <Users className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No teachers found</h3>
            <p className="text-muted-foreground">
              Try searching with different keywords or select another department
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
