import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Link } from "react-router";
import { 
  Users, 
  GraduationCap, 
  Award, 
  BookOpen, 
  TrendingUp,
  Calendar,
  Star,
  Play,
  ChevronRight
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedClass, setSelectedClass] = useState("all");
  
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1764720573370-5008f1ccc9fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGNsYXNzcm9vbSUyMGxlYXJuaW5nfGVufDF8fHx8MTc3MjIyNzM5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Excellence in Education",
      subtitle: "Nurturing Young Minds for a Brighter Tomorrow"
    },
    {
      image: "https://images.unsplash.com/photo-1603958956194-cf9718dba4b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMG1vZGVybnxlbnwxfHx8fDE3NzIzMDQ5NTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Modern Infrastructure",
      subtitle: "State-of-the-art Facilities for Holistic Development"
    },
    {
      image: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VyZW1vbnklMjBzdHVkZW50c3xlbnwxfHx8fDE3NzIzMDQ5NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Achieving Excellence",
      subtitle: "Empowering Students to Reach Their Full Potential"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: "Years of Excellence", value: 25, icon: Award },
    { label: "Total Students", value: 2500, icon: Users },
    { label: "Faculty Members", value: 150, icon: GraduationCap },
    { label: "Success Rate", value: 98, icon: TrendingUp, suffix: "%" }
  ];

  const classes = [
    { name: "Nursery", students: 120, color: "bg-chart-1" },
    { name: "KG", students: 150, color: "bg-chart-2" },
    { name: "Primary (1-5)", students: 600, color: "bg-chart-3" },
    { name: "Middle (6-8)", students: 550, color: "bg-chart-4" },
    { name: "Secondary (9-10)", students: 500, color: "bg-chart-5" },
    { name: "Senior (11-12)", students: 380, color: "bg-accent" }
  ];

  const topStudentsByClass = {
    all: [
      { name: "Aarav Sharma", class: "12th", percentage: 98.5, rank: 1, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
      { name: "Diya Patel", class: "12th", percentage: 97.8, rank: 2, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" },
      { name: "Rohan Kumar", class: "11th", percentage: 97.2, rank: 1, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" },
      { name: "Ananya Singh", class: "10th", percentage: 98.1, rank: 1, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" },
      { name: "Ishaan Verma", class: "9th", percentage: 96.5, rank: 1, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop" }
    ],
    "12th": [
      { name: "Aarav Sharma", class: "12th", percentage: 98.5, rank: 1, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
      { name: "Diya Patel", class: "12th", percentage: 97.8, rank: 2, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" },
      { name: "Priya Reddy", class: "12th", percentage: 96.9, rank: 3, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" }
    ],
    "11th": [
      { name: "Rohan Kumar", class: "11th", percentage: 97.2, rank: 1, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" },
      { name: "Sneha Jain", class: "11th", percentage: 96.4, rank: 2, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop" },
      { name: "Arjun Nair", class: "11th", percentage: 95.8, rank: 3, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop" }
    ],
    "10th": [
      { name: "Ananya Singh", class: "10th", percentage: 98.1, rank: 1, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" },
      { name: "Kabir Mehta", class: "10th", percentage: 97.3, rank: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
      { name: "Riya Desai", class: "10th", percentage: 96.7, rank: 3, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" }
    ],
    "9th": [
      { name: "Ishaan Verma", class: "9th", percentage: 96.5, rank: 1, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop" },
      { name: "Aisha Khan", class: "9th", percentage: 95.9, rank: 2, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop" },
      { name: "Vivek Iyer", class: "9th", percentage: 95.2, rank: 3, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" }
    ]
  };

  const topTeacher = {
    name: "Dr. Rajesh Kumar",
    designation: "Principal & Head of Academics",
    experience: "25 Years",
    qualification: "Ph.D in Education, M.Sc Physics",
    achievements: "National Award Winner, Published 15+ Research Papers",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    quote: "Education is not the learning of facts, but the training of the mind to think."
  };

  const events = [
    {
      title: "Annual Sports Day",
      date: "March 15, 2026",
      image: "https://images.unsplash.com/photo-1760259904989-3c9b99ad49d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaWVsZCUyMHN0dWRlbnRzfGVufDF8fHx8MTc3MjMwNDk1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Sports"
    },
    {
      title: "Science Exhibition",
      date: "March 22, 2026",
      image: "https://images.unsplash.com/photo-1608037222022-62649819f8aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMHNjaG9vbHxlbnwxfHx8fDE3NzIxOTU3MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Academic"
    },
    {
      title: "Annual Function",
      date: "April 5, 2026",
      image: "https://images.unsplash.com/photo-1686213011371-2aff28a08f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VyZW1vbnklMjBzdHVkZW50c3xlbnwxfHx8fDE3NzIzMDQ5NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Cultural"
    },
    {
      title: "Parent-Teacher Meeting",
      date: "March 30, 2026",
      image: "https://images.unsplash.com/photo-1649920442906-3c8ef428fb6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwdGVhY2hpbmclMjBzdHVkZW50c3xlbnwxfHx8fDE3NzIyNzQ3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Meeting"
    }
  ];

  const testimonials = [
    {
      name: "Mrs. Priya Sharma",
      role: "Parent",
      content: "SCH has transformed my child's learning experience. The dedicated faculty and modern teaching methods are exceptional.",
      rating: 5
    },
    {
      name: "Mr. Rajesh Kumar",
      role: "Parent",
      content: "The Child Track AI system gives us real-time insights into our child's progress. It's innovative and truly helpful.",
      rating: 5
    },
    {
      name: "Dr. Anjali Patel",
      role: "Parent",
      content: "Best decision we made was enrolling our children here. The holistic development approach is commendable.",
      rating: 5
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section with Auto Slider */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
            style={{ pointerEvents: index === currentSlide ? 'auto' : 'none' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="container mx-auto px-4">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="max-w-2xl"
                >
                  <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                    {slide.title}
                  </h1>
                  <p className="text-xl text-white/90 mb-8">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" asChild className="bg-accent hover:bg-accent/90">
                      <Link to="/admission">Admission Open</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20">
                      <Link to="/results">View Results</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20">
                      <Link to="/student">Parent Login</Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-accent w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Animated Counters */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 rounded-full bg-accent/10">
                        <stat.icon className="h-8 w-8 text-accent" />
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.value}{stat.suffix || '+'}
                    </div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Students Section with Class Filter Tabs */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-accent">Excellence</Badge>
            <h2 className="text-4xl font-bold mb-4">Top Performers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Celebrating our outstanding students who exemplify academic excellence
            </p>
          </div>

          <Tabs defaultValue="all" className="w-full" onValueChange={setSelectedClass}>
            <div className="flex justify-center mb-8">
              <TabsList className="bg-card">
                <TabsTrigger value="all">All Classes</TabsTrigger>
                <TabsTrigger value="12th">Class 12th</TabsTrigger>
                <TabsTrigger value="11th">Class 11th</TabsTrigger>
                <TabsTrigger value="10th">Class 10th</TabsTrigger>
                <TabsTrigger value="9th">Class 9th</TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(topStudentsByClass).map(([classKey, students]) => (
              <TabsContent key={classKey} value={classKey}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {students.map((student, index) => (
                    <motion.div
                      key={student.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
                        <CardContent className="pt-6">
                          <div className="flex items-center mb-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden bg-muted mr-4">
                              <img
                                src={student.image}
                                alt={student.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{student.name}</h3>
                              <p className="text-sm text-muted-foreground">Class {student.class}</p>
                            </div>
                            {student.rank <= 3 && (
                              <Badge className="bg-warning">Rank #{student.rank}</Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1 text-warning">
                              <Star className="h-4 w-4 fill-current" />
                              <Star className="h-4 w-4 fill-current" />
                              <Star className="h-4 w-4 fill-current" />
                              <Star className="h-4 w-4 fill-current" />
                              <Star className="h-4 w-4 fill-current" />
                            </div>
                            <div className="text-2xl font-bold text-accent">
                              {student.percentage}%
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Top Teacher Highlight */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary">Leadership</Badge>
            <h2 className="text-4xl font-bold mb-4">Our Principal</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Leading with vision, inspiring excellence
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <Card className="overflow-hidden shadow-2xl">
              <div className="md:flex">
                <div className="md:w-1/3 relative">
                  <div className="h-full min-h-[400px] bg-gradient-to-br from-primary to-accent">
                    <img
                      src={topTeacher.image}
                      alt={topTeacher.name}
                      className="w-full h-full object-cover mix-blend-overlay"
                    />
                  </div>
                </div>
                <div className="md:w-2/3">
                  <CardContent className="p-8 md:p-12">
                    <h3 className="text-3xl font-bold mb-2">{topTeacher.name}</h3>
                    <p className="text-accent font-semibold mb-6">{topTeacher.designation}</p>
                    
                    <div className="grid grid-cols-2 gap-6 mb-6">
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Experience</div>
                        <div className="font-semibold">{topTeacher.experience}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Qualification</div>
                        <div className="font-semibold">{topTeacher.qualification}</div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="text-sm text-muted-foreground mb-2">Achievements</div>
                      <p className="text-sm">{topTeacher.achievements}</p>
                    </div>

                    <div className="bg-muted/50 p-6 rounded-lg border-l-4 border-accent">
                      <p className="italic text-muted-foreground">"{topTeacher.quote}"</p>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Classes Offered */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary">Programs</Badge>
            <h2 className="text-4xl font-bold mb-4">Classes Offered</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From Nursery to Senior Secondary - Complete Educational Journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls, index) => (
              <motion.div
                key={cls.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-all">
                  <CardContent className="pt-6">
                    <div className={`w-16 h-16 rounded-full ${cls.color} mb-4 flex items-center justify-center`}>
                      <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{cls.name}</h3>
                    <p className="text-muted-foreground">{cls.students} Students Enrolled</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Events Gallery */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-success">Events</Badge>
            <h2 className="text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay updated with our latest activities and programs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform hover:scale-110"
                    />
                    <Badge className="absolute top-4 right-4 bg-accent">
                      {event.category}
                    </Badge>
                  </div>
                  <CardContent className="pt-4">
                    <div className="flex items-center text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      {event.date}
                    </div>
                    <h3 className="font-semibold">{event.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-primary">Virtual Tour</Badge>
            <h2 className="text-4xl font-bold mb-8">Experience Our Campus</h2>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1603958956194-cf9718dba4b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMG1vZGVybnxlbnwxfHx8fDE3NzIzMDQ5NTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Campus Video"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/50 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-10 w-10 text-white ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-warning">Testimonials</Badge>
            <h2 className="text-4xl font-bold mb-4">What Parents Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from our satisfied parents about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-1 text-warning mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliation Details */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-success">Accredited</Badge>
            <h2 className="text-4xl font-bold mb-6">Affiliated With</h2>
            <p className="text-muted-foreground mb-8">
              SCH is affiliated with CBSE (Central Board of Secondary Education) and recognized by the State Education Department
            </p>
            <div className="flex flex-wrap justify-center gap-6 items-center">
              <div className="p-6 bg-background rounded-lg">
                <div className="text-2xl font-bold text-primary">CBSE</div>
                <div className="text-sm text-muted-foreground">Affiliation No: 1234567</div>
              </div>
              <div className="p-6 bg-background rounded-lg">
                <div className="text-2xl font-bold text-primary">ISO 9001:2015</div>
                <div className="text-sm text-muted-foreground">Quality Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join SCH?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Start your child's journey towards excellence. Admissions are now open for the academic year 2026-27
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/admission">
                Apply Now <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20">
              <Link to="/campus">Schedule a Visit</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}