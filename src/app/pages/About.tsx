import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Target, Eye, Award, Users, TrendingUp, Newspaper, Trophy, Briefcase, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const management = [
    {
      name: "Dr. Rajesh Kumar",
      position: "Principal",
      qualification: "Ph.D. in Education, M.Sc Physics",
      experience: "25+ years",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
    },
    {
      name: "Mrs. Meera Patel",
      position: "Vice Principal",
      qualification: "M.Ed., M.A. English",
      experience: "20+ years",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
    },
    {
      name: "Mr. Amit Kumar",
      position: "Academic Coordinator",
      qualification: "M.Sc., B.Ed.",
      experience: "15+ years",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    },
    {
      name: "Ms. Priya Singh",
      position: "Activities Coordinator",
      qualification: "M.A. Psychology",
      experience: "12+ years",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
    }
  ];

  const teachers = [
    {
      name: "Dr. Neha Sharma",
      subject: "Mathematics",
      qualification: "Ph.D. Mathematics",
      experience: "18 years",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop"
    },
    {
      name: "Mr. Vikram Singh",
      subject: "Physics",
      qualification: "M.Sc. Physics",
      experience: "15 years",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop"
    },
    {
      name: "Mrs. Anjali Verma",
      subject: "English",
      qualification: "M.A. English",
      experience: "12 years",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop"
    },
    {
      name: "Mr. Rahul Desai",
      subject: "Chemistry",
      qualification: "M.Sc. Chemistry",
      experience: "14 years",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
    },
    {
      name: "Ms. Kavita Jain",
      subject: "Biology",
      qualification: "M.Sc. Biology",
      experience: "10 years",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop"
    },
    {
      name: "Mr. Suresh Kumar",
      subject: "Computer Science",
      qualification: "M.Tech CS",
      experience: "16 years",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop"
    },
    {
      name: "Mrs. Deepa Nair",
      subject: "Social Science",
      qualification: "M.A. History",
      experience: "11 years",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop"
    },
    {
      name: "Mr. Arjun Reddy",
      subject: "Physical Education",
      qualification: "M.P.Ed",
      experience: "9 years",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop"
    },
    {
      name: "Ms. Shruti Mehta",
      subject: "Hindi",
      qualification: "M.A. Hindi",
      experience: "13 years",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop"
    }
  ];

  const achievements = [
    { title: "100% Pass Rate", desc: "For 5 consecutive years", icon: Trophy },
    { title: "Science Excellence", desc: "District Level Winners", icon: Award },
    { title: "Sports Champions", desc: "State Level Runners-up", icon: TrendingUp },
    { title: "Best School 2025", desc: "Regional Award", icon: Award },
    { title: "Green School", desc: "Eco-friendly Certification", icon: Trophy },
    { title: "Tech Integration", desc: "Smart Classroom Award", icon: TrendingUp }
  ];

  const mediaCoverage = [
    {
      outlet: "The Times of India",
      headline: "SCH Sets New Standards in Education",
      date: "February 15, 2026",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=300&fit=crop"
    },
    {
      outlet: "Education Today",
      headline: "AI-Powered Child Tracking System Launches at SCH",
      date: "January 10, 2026",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop"
    },
    {
      outlet: "Local News Network",
      headline: "Students Win National Science Olympiad",
      date: "December 5, 2025",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop"
    }
  ];

  const jobOpenings = [
    {
      title: "Mathematics Teacher",
      department: "Secondary Education",
      type: "Full-time",
      experience: "5+ years"
    },
    {
      title: "Physics Teacher",
      department: "Senior Secondary",
      type: "Full-time",
      experience: "3+ years"
    },
    {
      title: "Sports Coach",
      department: "Physical Education",
      type: "Full-time",
      experience: "4+ years"
    },
    {
      title: "Lab Assistant",
      department: "Science Department",
      type: "Full-time",
      experience: "2+ years"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-4 bg-accent">About SCH</Badge>
            <h1 className="text-5xl font-bold mb-6">
              Shaping Future Leaders Since 2001
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              With 25 years of excellence in education, we nurture young minds through innovation, dedication, and holistic development
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground">
                A legacy of educational excellence and innovation
              </p>
            </div>
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Established in 2001, SCH has been at the forefront of educational innovation and excellence. What started as a small institution with just 50 students has grown into a premier educational establishment serving over 2,500 students from Nursery to Class 12.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our journey has been marked by continuous improvement, adoption of cutting-edge teaching methodologies, and an unwavering commitment to student success. We believe in nurturing not just academic excellence but also character, creativity, and critical thinking.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  With state-of-the-art infrastructure, highly qualified faculty, and a student-centric approach, SCH has become the preferred choice for parents who value quality education and holistic development for their children.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mr-4">
                      <Eye className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold">Our Vision</h3>
                  </div>
                  <p className="text-muted-foreground">
                    To be a globally recognized educational institution that empowers students with knowledge, skills, and values to become responsible global citizens and future leaders who contribute positively to society.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mr-4">
                      <Target className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold">Our Mission</h3>
                  </div>
                  <p className="text-muted-foreground">
                    To provide high-quality, inclusive education that fosters academic excellence, critical thinking, creativity, and moral values. We are committed to creating a nurturing environment where every student can discover their potential and achieve their dreams.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Team */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary">Leadership</Badge>
            <h2 className="text-4xl font-bold mb-4">Core Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced leaders driving our educational vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {management.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 bg-muted">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                      <p className="text-accent font-medium text-sm mb-2">{member.position}</p>
                      <p className="text-xs text-muted-foreground mb-1">{member.qualification}</p>
                      <Badge variant="outline" className="text-xs">{member.experience}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-accent">Our Faculty</Badge>
            <h2 className="text-4xl font-bold mb-4">Meet Our Teachers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Dedicated educators committed to student success and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachers.map((teacher, index) => (
              <motion.div
                key={teacher.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-xl transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden bg-muted mr-4">
                        <img
                          src={teacher.image}
                          alt={teacher.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{teacher.name}</h3>
                        <p className="text-sm text-accent">{teacher.subject}</p>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Qualification:</span>
                        <span className="font-medium">{teacher.qualification}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Experience:</span>
                        <span className="font-medium">{teacher.experience}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-warning">Achievements</Badge>
            <h2 className="text-4xl font-bold mb-4">Our Accolades</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Recognition and awards that make us proud
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center mr-4 flex-shrink-0">
                        <achievement.icon className="h-6 w-6 text-warning" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-success">Media Coverage</Badge>
            <h2 className="text-4xl font-bold mb-4">In The News</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our achievements and innovations featured in leading publications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {mediaCoverage.map((article, index) => (
              <motion.div
                key={article.headline}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.headline}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-background text-foreground">
                        <Newspaper className="h-3 w-3 mr-1" />
                        {article.outlet}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="pt-4">
                    <h3 className="font-semibold mb-2 line-clamp-2">{article.headline}</h3>
                    <p className="text-sm text-muted-foreground">{article.date}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Page */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary">Careers</Badge>
            <h2 className="text-4xl font-bold mb-4">Join Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Be part of an institution that values excellence and innovation
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-center mb-4">
                  We are always looking for passionate educators and professionals who share our vision of transforming education. Join us in making a difference in students' lives.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">150+</div>
                    <div className="text-sm text-muted-foreground">Faculty Members</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">25+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">50+</div>
                    <div className="text-sm text-muted-foreground">Support Staff</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">95%</div>
                    <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-2xl font-bold mb-6">Current Openings</h3>
            <div className="space-y-4">
              {jobOpenings.map((job, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="mb-4 md:mb-0">
                        <h4 className="font-semibold text-lg mb-1">{job.title}</h4>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" />
                            {job.department}
                          </span>
                          <span>•</span>
                          <span>{job.type}</span>
                          <span>•</span>
                          <span>Experience: {job.experience}</span>
                        </div>
                      </div>
                      <Button>Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">Application Form</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input id="fullName" placeholder="Enter your name" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="Enter email" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="Enter phone" />
                    </div>
                    <div>
                      <Label htmlFor="position">Position Applying For *</Label>
                      <Input id="position" placeholder="Enter position" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="experience">Years of Experience *</Label>
                    <Input id="experience" type="number" placeholder="Enter years" />
                  </div>
                  <div>
                    <Label htmlFor="qualification">Highest Qualification *</Label>
                    <Input id="qualification" placeholder="Enter qualification" />
                  </div>
                  <div>
                    <Label htmlFor="coverLetter">Cover Letter</Label>
                    <Textarea
                      id="coverLetter"
                      placeholder="Tell us why you want to join SCH..."
                      rows={4}
                    />
                  </div>
                  <Button className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
