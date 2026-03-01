import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { CheckCircle2, Download, FileText, Calendar, Users, BookOpen, AlertCircle } from "lucide-react";
import { Link } from "react-router";

export default function Admission() {
  return (
    <div className="flex flex-col">
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent">Admissions 2026-27</Badge>
          <h1 className="text-5xl font-bold mb-6">Join Our School Family</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90 mb-8">
            Admissions are now open. Start your child's journey towards excellence
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/admission/apply">Apply Online Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20">
              <Download className="h-5 w-5 mr-2" />
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Important Dates</h2>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Application Opens", date: "March 1, 2026", icon: Calendar },
              { title: "Application Closes", date: "April 30, 2026", icon: Calendar },
              { title: "Entrance Test", date: "May 10-15, 2026", icon: BookOpen },
              { title: "Result Declaration", date: "May 20, 2026", icon: FileText }
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mr-4">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Eligibility Criteria</h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    { class: "Nursery", age: "3+ years (as on 31st March 2026)" },
                    { class: "KG", age: "4+ years (as on 31st March 2026)" },
                    { class: "Class 1", age: "5+ years (as on 31st March 2026)" },
                    { class: "Class 2-5", age: "Previous class completion certificate required" },
                    { class: "Class 6-10", age: "Previous year marksheet with minimum 50% marks" },
                    { class: "Class 11-12", age: "Class 10 pass with minimum 60% marks" }
                  ].map((criteria, index) => (
                    <div key={index} className="flex items-start pb-4 border-b last:border-0">
                      <CheckCircle2 className="h-5 w-5 text-success mr-3 mt-1 flex-shrink-0" />
                      <div className="flex-1 flex justify-between items-center">
                        <span className="font-semibold">{criteria.class}</span>
                        <span className="text-sm text-muted-foreground">{criteria.age}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Admission Process Timeline */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Admission Process</h2>
          <div className="max-w-4xl mx-auto grid gap-6">
            {[
              { step: 1, title: "Submit Enquiry Form", desc: "Fill out the online enquiry form with basic details" },
              { step: 2, title: "Online Registration", desc: "Complete the detailed registration form with all required information" },
              { step: 3, title: "Document Verification", desc: "Submit necessary documents for verification" },
              { step: 4, title: "Entrance Test (for Class 1 onwards)", desc: "Student will appear for age-appropriate entrance test" },
              { step: 5, title: "Parent-Student Interaction", desc: "Meeting with principal and academic coordinator" },
              { step: 6, title: "Admission Confirmation", desc: "Receive admission confirmation and fee payment details" }
            ].map((item) => (
              <Card key={item.step}>
                <CardContent className="pt-6 flex items-center">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" asChild>
              <Link to="/admission/apply">Start Application Process</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Admission Guidelines</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <AlertCircle className="h-5 w-5 text-warning mr-2" />
                      Documents Required
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground ml-7">
                      <li>Original Birth Certificate</li>
                      <li>Transfer Certificate (if applicable)</li>
                      <li>Previous year marksheet (for Class 2 onwards)</li>
                      <li>Aadhar Card copy of student and parents</li>
                      <li>Passport size photographs (4 copies)</li>
                      <li>Address proof (Electricity bill/Aadhar/Passport)</li>
                      <li>Medical fitness certificate</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">General Instructions</h3>
                    <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground ml-7">
                      <li>All fields in the application form are mandatory unless marked optional</li>
                      <li>Ensure all documents are properly scanned and legible</li>
                      <li>Keep the application ID safe for future reference</li>
                      <li>Admission is subject to availability of seats</li>
                      <li>False information will lead to cancellation of admission</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Enquiry Form</h2>
            <Card>
              <CardContent className="pt-6">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="studentName">Student Name</Label>
                      <Input id="studentName" placeholder="Enter student name" />
                    </div>
                    <div>
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Input id="dob" type="date" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="class">Class Applying For</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nursery">Nursery</SelectItem>
                        <SelectItem value="kg">KG</SelectItem>
                        <SelectItem value="1">Class 1</SelectItem>
                        <SelectItem value="2">Class 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="parentName">Parent/Guardian Name</Label>
                      <Input id="parentName" placeholder="Enter name" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="Enter phone" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter email" />
                  </div>
                  <div>
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea id="message" placeholder="Any specific queries..." />
                  </div>
                  <Button className="w-full">Submit Enquiry</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Fee Structure 2026-27</h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Class</th>
                        <th className="text-right py-3 px-4">Admission Fee</th>
                        <th className="text-right py-3 px-4">Annual Fee</th>
                        <th className="text-right py-3 px-4">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { class: "Nursery - KG", admission: "10,000", annual: "45,000", total: "55,000" },
                        { class: "Class 1-5", admission: "12,000", annual: "50,000", total: "62,000" },
                        { class: "Class 6-8", admission: "15,000", annual: "55,000", total: "70,000" },
                        { class: "Class 9-10", admission: "18,000", annual: "60,000", total: "78,000" },
                        { class: "Class 11-12", admission: "20,000", annual: "65,000", total: "85,000" }
                      ].map((row) => (
                        <tr key={row.class} className="border-b">
                          <td className="py-3 px-4">{row.class}</td>
                          <td className="text-right py-3 px-4">₹{row.admission}</td>
                          <td className="text-right py-3 px-4">₹{row.annual}</td>
                          <td className="text-right py-3 px-4 font-semibold">₹{row.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 flex justify-center">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Fee Structure
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1">
                <AccordionTrigger>What documents are required for admission?</AccordionTrigger>
                <AccordionContent>
                  Birth certificate, previous school report card, transfer certificate, passport size photos, and Aadhaar card copy.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>What is the admission age criteria?</AccordionTrigger>
                <AccordionContent>
                  For Nursery: 3+ years, KG: 4+ years, Class 1: 5+ years (as on 31st March).
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Is there a sibling discount?</AccordionTrigger>
                <AccordionContent>
                  Yes, we offer 10% discount on annual fee for the second child and 15% for the third child.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Are scholarships available?</AccordionTrigger>
                <AccordionContent>
                  Yes, we offer merit-based scholarships for students scoring above 90% in previous year examinations.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}