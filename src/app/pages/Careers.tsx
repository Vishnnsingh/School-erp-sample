import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Briefcase, MapPin, Clock, IndianRupee, Users, GraduationCap, Upload, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const openPositions = [
  {
    id: 1,
    title: "Mathematics Teacher",
    department: "Academic",
    location: "Main Campus",
    type: "Full-time",
    experience: "3-5 years",
    salary: "₹4.5 - 6.5 LPA",
    description: "We are seeking an experienced Mathematics teacher for senior secondary classes.",
    requirements: ["B.Ed with Mathematics specialization", "Minimum 3 years teaching experience", "Strong conceptual knowledge"],
  },
  {
    id: 2,
    title: "Science Lab Assistant",
    department: "Laboratory",
    location: "Main Campus",
    type: "Full-time",
    experience: "1-3 years",
    salary: "₹2.5 - 3.5 LPA",
    description: "Looking for a Lab Assistant to maintain and manage science laboratory equipment.",
    requirements: ["B.Sc in relevant field", "Laboratory experience preferred", "Safety protocol knowledge"],
  },
  {
    id: 3,
    title: "English Teacher",
    department: "Academic",
    location: "Main Campus",
    type: "Full-time",
    experience: "2-4 years",
    salary: "₹4.0 - 6.0 LPA",
    description: "Seeking passionate English teacher for middle and senior classes.",
    requirements: ["M.A in English with B.Ed", "Excellent communication skills", "Creative teaching methods"],
  },
  {
    id: 4,
    title: "Sports Coach",
    department: "Physical Education",
    location: "Sports Ground",
    type: "Full-time",
    experience: "4-6 years",
    salary: "₹3.5 - 5.5 LPA",
    description: "Looking for experienced sports coach specializing in athletics and team sports.",
    requirements: ["B.P.Ed or equivalent", "Coaching certification", "Experience in inter-school competitions"],
  },
  {
    id: 5,
    title: "IT Administrator",
    department: "Administration",
    location: "Main Campus",
    type: "Full-time",
    experience: "2-5 years",
    salary: "₹4.0 - 6.5 LPA",
    description: "Manage school IT infrastructure, computer labs, and digital learning systems.",
    requirements: ["B.Tech/MCA in Computer Science", "Network administration experience", "Hardware troubleshooting"],
  },
];

const benefits = [
  "Competitive salary package",
  "Professional development opportunities",
  "Health insurance",
  "Paid time off",
  "Modern teaching facilities",
  "Collaborative work environment",
];

export default function Careers() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    qualification: "",
    currentSalary: "",
    expectedSalary: "",
    coverLetter: "",
  });

  const [selectedJob, setSelectedJob] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted successfully! We'll contact you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      qualification: "",
      currentSalary: "",
      expectedSalary: "",
      coverLetter: "",
    });
  };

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
            <Briefcase className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Join Our Team</h1>
            <p className="text-xl text-primary-foreground/90">
              Build your career with us and shape the future of education
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Why Join Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Why Work With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="p-4 flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Open Positions */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Current Openings</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {openPositions.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle className="mb-2">{job.title}</CardTitle>
                        <Badge>{job.department}</Badge>
                      </div>
                      <Button
                        onClick={() => {
                          setSelectedJob(job.id);
                          setFormData({ ...formData, position: job.title });
                          document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        Apply Now
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{job.description}</p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                        <span>{job.experience}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <IndianRupee className="h-4 w-4 text-muted-foreground" />
                        <span>{job.salary}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold mb-2">Requirements:</p>
                      <ul className="space-y-1">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <motion.div
          id="application-form"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Apply for a Position</CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you soon
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="position">Position Applied For *</Label>
                    <Select value={formData.position} onValueChange={(value) => setFormData({ ...formData, position: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        {openPositions.map((job) => (
                          <SelectItem key={job.id} value={job.title}>
                            {job.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Total Experience *</Label>
                    <Input
                      id="experience"
                      placeholder="e.g., 5 years"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qualification">Highest Qualification *</Label>
                    <Input
                      id="qualification"
                      placeholder="e.g., M.A., B.Ed"
                      value={formData.qualification}
                      onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentSalary">Current Salary</Label>
                    <Input
                      id="currentSalary"
                      placeholder="₹ per annum"
                      value={formData.currentSalary}
                      onChange={(e) => setFormData({ ...formData, currentSalary: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="expectedSalary">Expected Salary *</Label>
                    <Input
                      id="expectedSalary"
                      placeholder="₹ per annum"
                      value={formData.expectedSalary}
                      onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coverLetter">Cover Letter *</Label>
                  <Textarea
                    id="coverLetter"
                    placeholder="Tell us why you'd be a great fit for this position..."
                    rows={6}
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="resume">Upload Resume *</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="cursor-pointer"
                    />
                    <Button type="button" variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Browse
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Accepted formats: PDF, DOC, DOCX (Max 5MB)
                  </p>
                </div>

                <div className="flex items-start space-x-2">
                  <input type="checkbox" id="terms" className="mt-1 rounded" required />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I agree that the information provided is accurate and I consent to the processing of my personal data for recruitment purposes.
                  </label>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
