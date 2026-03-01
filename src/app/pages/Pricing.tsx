import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Check, Star, Zap, Crown } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

export default function Pricing() {
  const plans = [
    {
      name: "School Website",
      price: "₹15,000",
      period: "one-time",
      icon: Star,
      color: "bg-chart-1",
      popular: false,
      features: [
        "Responsive Modern Website",
        "1 Year Free Maintenance",
        "Content Management System",
        "Event & Gallery Management",
        "Contact Forms",
        "SEO Optimized",
        "Mobile Responsive",
        "Free SSL Certificate"
      ],
      description: "Perfect for schools looking to establish their online presence"
    },
    {
      name: "Result Management",
      price: "₹15,000",
      period: "setup + ₹15,000/month",
      icon: Zap,
      color: "bg-chart-2",
      popular: true,
      features: [
        "Digital Report Cards",
        "Mark Entry System",
        "Excel Upload Support",
        "Student Performance Analytics",
        "PDF Generation",
        "Rank Calculation",
        "Parent Portal Access",
        "Teacher Dashboard",
        "Automated Notifications"
      ],
      description: "Comprehensive solution for managing academic results"
    },
    {
      name: "Child Track AI",
      price: "₹15,000",
      period: "setup + ₹15,000/month",
      icon: Crown,
      color: "bg-chart-3",
      popular: false,
      features: [
        "AI Performance Prediction",
        "Homework Tracking",
        "Attendance Management",
        "Real-time Progress Reports",
        "Teacher-Student-Parent Portal",
        "Feedback System",
        "Gamified Badges",
        "Smart Analytics Dashboard",
        "Complaint Management"
      ],
      description: "AI-powered system to track and enhance student performance"
    },
    {
      name: "Complete Package",
      price: "₹25,000",
      period: "one-time + service charges",
      icon: Crown,
      color: "bg-accent",
      popular: true,
      features: [
        "All Website Features",
        "All Result Management Features",
        "All Child Track AI Features",
        "Priority Support",
        "Custom Integrations",
        "Advanced Analytics",
        "Dedicated Account Manager",
        "Free Training Sessions",
        "Lifetime Updates",
        "Mobile App Access"
      ],
      description: "Complete digital ecosystem for your school at the best value"
    }
  ];

  const comparison = [
    {
      feature: "Website Management",
      website: true,
      result: false,
      childtrack: false,
      combo: true
    },
    {
      feature: "Result Management",
      website: false,
      result: true,
      childtrack: false,
      combo: true
    },
    {
      feature: "AI Performance Tracking",
      website: false,
      result: false,
      childtrack: true,
      combo: true
    },
    {
      feature: "Parent Portal",
      website: false,
      result: true,
      childtrack: true,
      combo: true
    },
    {
      feature: "Teacher Dashboard",
      website: false,
      result: true,
      childtrack: true,
      combo: true
    },
    {
      feature: "Mobile App",
      website: false,
      result: false,
      childtrack: true,
      combo: true
    },
    {
      feature: "Analytics & Reports",
      website: false,
      result: true,
      childtrack: true,
      combo: true
    },
    {
      feature: "Priority Support",
      website: false,
      result: false,
      childtrack: false,
      combo: true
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
            <Badge className="mb-4 bg-accent">Pricing</Badge>
            <h1 className="text-5xl font-bold mb-6">Choose Your Perfect Plan</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Affordable solutions designed to transform your school's digital infrastructure
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={plan.popular ? "md:scale-105" : ""}
              >
                <Card className={`h-full hover:shadow-2xl transition-all relative ${plan.popular ? 'border-accent border-2' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-accent">Most Popular</Badge>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-8 pt-8">
                    <div className={`w-16 h-16 rounded-full ${plan.color} mx-auto mb-4 flex items-center justify-center`}>
                      <plan.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 min-h-[40px]">
                      {plan.description}
                    </p>
                    <div>
                      <div className="text-4xl font-bold text-accent mb-1">{plan.price}</div>
                      <div className="text-sm text-muted-foreground">{plan.period}</div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <Check className="h-5 w-5 text-success mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link to="/admission">Get Started</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary">Compare Plans</Badge>
            <h2 className="text-4xl font-bold mb-4">Detailed Comparison</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Compare features across all plans to find the best fit for your school
            </p>
          </div>

          <div className="max-w-6xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-4 px-4 font-semibold">Features</th>
                  <th className="text-center py-4 px-4 font-semibold">Website</th>
                  <th className="text-center py-4 px-4 font-semibold">Result</th>
                  <th className="text-center py-4 px-4 font-semibold">Child Track</th>
                  <th className="text-center py-4 px-4 font-semibold bg-accent/5">Combo</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, index) => (
                  <tr key={row.feature} className={index % 2 === 0 ? 'bg-background' : ''}>
                    <td className="py-4 px-4">{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {row.website ? (
                        <Check className="h-5 w-5 text-success mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.result ? (
                        <Check className="h-5 w-5 text-success mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.childtrack ? (
                        <Check className="h-5 w-5 text-success mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4 bg-accent/5">
                      {row.combo ? (
                        <Check className="h-5 w-5 text-success mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-warning">FAQ</Badge>
              <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "What is included in the one-time setup fee?",
                  a: "The setup fee includes complete system installation, data migration, staff training, and initial configuration according to your school's requirements."
                },
                {
                  q: "Can I upgrade or downgrade my plan?",
                  a: "Yes, you can upgrade or downgrade your plan at any time. The pricing will be adjusted accordingly from the next billing cycle."
                },
                {
                  q: "Is technical support included?",
                  a: "Yes, all plans include technical support. The Complete Package includes priority support with a dedicated account manager."
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept bank transfers, cheques, and online payment through UPI, credit/debit cards, and net banking."
                }
              ].map((faq, index) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-2">{faq.q}</h3>
                      <p className="text-muted-foreground text-sm">{faq.a}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-accent to-accent/80 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your School?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join hundreds of schools already using our digital ecosystem
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary">
              <Link to="/admission">Get Started Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur border-white text-white hover:bg-white/20">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
