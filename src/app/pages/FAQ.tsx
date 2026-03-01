import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { ChevronDown, ChevronUp, Search, HelpCircle, BookOpen, Users, CreditCard, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const faqCategories = [
  { id: "general", name: "General", icon: HelpCircle, color: "bg-blue-500" },
  { id: "admission", name: "Admission", icon: BookOpen, color: "bg-green-500" },
  { id: "academic", name: "Academic", icon: Users, color: "bg-purple-500" },
  { id: "fees", name: "Fees", icon: CreditCard, color: "bg-orange-500" },
  { id: "events", name: "Events", icon: Calendar, color: "bg-pink-500" },
];

const faqs = [
  {
    category: "general",
    question: "What are the school timings?",
    answer: "School timings are from 8:00 AM to 2:30 PM for all classes. The gates open at 7:30 AM and close at 2:45 PM."
  },
  {
    category: "general",
    question: "Is transport facility available?",
    answer: "Yes, we provide transport facility covering major areas of the city. GPS-enabled buses with trained drivers ensure safe transportation for students."
  },
  {
    category: "general",
    question: "What is the student-teacher ratio?",
    answer: "We maintain a healthy student-teacher ratio of 25:1 to ensure personalized attention and effective learning."
  },
  {
    category: "admission",
    question: "What is the admission process?",
    answer: "The admission process includes: 1) Online registration, 2) Submission of required documents, 3) Interaction with the child, 4) Fee payment, and 5) Admission confirmation."
  },
  {
    category: "admission",
    question: "What documents are required for admission?",
    answer: "Required documents include: Birth certificate, Aadhar card, Transfer certificate (if applicable), Previous year report card, Passport size photographs, and Address proof."
  },
  {
    category: "admission",
    question: "What is the age criteria for admission?",
    answer: "For Nursery: 3+ years, LKG: 4+ years, UKG: 5+ years, Class 1: 6+ years (as on March 31st of the admission year)."
  },
  {
    category: "admission",
    question: "Is there an entrance test?",
    answer: "For Classes 1-10, a simple interaction/assessment is conducted to understand the child's current academic level. For Nursery to UKG, only a parent-child interaction is required."
  },
  {
    category: "academic",
    question: "Which board does the school follow?",
    answer: "The school is affiliated with CBSE (Central Board of Secondary Education) and follows the CBSE curriculum for all classes."
  },
  {
    category: "academic",
    question: "What is the medium of instruction?",
    answer: "The medium of instruction is English for all subjects except Hindi and regional language subjects."
  },
  {
    category: "academic",
    question: "Are extra-curricular activities provided?",
    answer: "Yes, we offer a wide range of extra-curricular activities including sports, music, dance, art, drama, robotics, and various clubs."
  },
  {
    category: "academic",
    question: "What is the evaluation system?",
    answer: "We follow CCE (Continuous and Comprehensive Evaluation) as per CBSE guidelines, with periodic assessments, projects, and practical work throughout the year."
  },
  {
    category: "fees",
    question: "What is the fee structure?",
    answer: "Fee structure varies by grade and includes tuition fee, development fee, and activity fee. Please visit our Pricing page or contact the admission office for detailed information."
  },
  {
    category: "fees",
    question: "What are the payment options?",
    answer: "Fees can be paid online through credit/debit card, net banking, UPI, or offline through cheque/cash at the school office."
  },
  {
    category: "fees",
    question: "Is fee refundable?",
    answer: "Admission fee and security deposit are non-refundable. Tuition fee is refundable as per school policy if withdrawal is done before the session starts."
  },
  {
    category: "fees",
    question: "Are there any scholarship programs?",
    answer: "Yes, we offer merit-based scholarships and need-based financial assistance. Applications are reviewed annually based on academic performance and family circumstances."
  },
  {
    category: "events",
    question: "What annual events does the school organize?",
    answer: "Annual events include Sports Day, Annual Function, Science Exhibition, Cultural Festival, Independence Day, Republic Day, Teachers' Day, and Children's Day celebrations."
  },
  {
    category: "events",
    question: "Are parents allowed to visit the school?",
    answer: "Yes, parents can visit the school during designated hours after taking prior appointment. Regular parent-teacher meetings are also scheduled throughout the year."
  },
  {
    category: "events",
    question: "Does the school organize educational trips?",
    answer: "Yes, educational field trips, excursions, and industrial visits are organized regularly as part of experiential learning."
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Find answers to common questions about our school
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for questions..."
                className="pl-12 py-6 text-lg bg-white dark:bg-gray-800"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Button
            variant={activeCategory === "all" ? "default" : "outline"}
            onClick={() => setActiveCategory("all")}
            size="lg"
          >
            All Questions
          </Button>
          {faqCategories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              size="lg"
            >
              <category.icon className="h-5 w-5 mr-2" />
              {category.name}
            </Button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <Card className="p-12 text-center">
              <HelpCircle className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No questions found</h3>
              <p className="text-muted-foreground">
                Try searching with different keywords or browse all categories
              </p>
            </Card>
          ) : (
            filteredFaqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">
                            {faqCategories.find(c => c.id === faq.category)?.name}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                        <AnimatePresence>
                          {openQuestion === index && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <p className="text-muted-foreground leading-relaxed">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <Button variant="ghost" size="icon">
                        {openQuestion === index ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto mt-16"
        >
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-2">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
              <p className="text-muted-foreground mb-6">
                Can't find the answer you're looking for? Please contact our admission office.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg">
                  Contact Us
                </Button>
                <Button size="lg" variant="outline">
                  Schedule a Visit
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
