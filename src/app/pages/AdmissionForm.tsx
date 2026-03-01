import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Stepper, Step } from "../components/ui/stepper";
import { FileUpload } from "../components/ui/file-upload";
import { CheckCircle2, Upload, AlertCircle, Download, FileText, Printer, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { toast } from "sonner";
import confetti from "canvas-confetti";

export default function AdmissionForm() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Student Details
    studentName: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    aadharNo: "",
    
    // Parent Details
    fatherName: "",
    fatherOccupation: "",
    fatherPhone: "",
    fatherEmail: "",
    motherName: "",
    motherOccupation: "",
    motherPhone: "",
    motherEmail: "",
    
    // Address
    address: "",
    city: "",
    state: "",
    pincode: "",
    
    // Academic
    classApplying: "",
    previousSchool: "",
    lastPercentage: "",
    
    // Documents
    documents: [] as File[]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  const totalSteps = 5;
  const progressPercentage = (currentStep / totalSteps) * 100;

  const steps: Step[] = [
    { title: "Student Details", description: "Basic information" },
    { title: "Parent Details", description: "Guardian information" },
    { title: "Address", description: "Contact details" },
    { title: "Academic", description: "Educational background" },
    { title: "Documents", description: "Upload files" }
  ];

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const validateAadhar = (aadhar: string): boolean => {
    const aadharRegex = /^\d{12}$/;
    return aadharRegex.test(aadhar.replace(/\s/g, ''));
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.studentName.trim()) {
        newErrors.studentName = "Student name is required";
      } else if (formData.studentName.length < 3) {
        newErrors.studentName = "Name must be at least 3 characters";
      }
      
      if (!formData.dob) {
        newErrors.dob = "Date of birth is required";
      } else {
        const today = new Date();
        const birthDate = new Date(formData.dob);
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 2 || age > 20) {
          newErrors.dob = "Age must be between 2 and 20 years";
        }
      }
      
      if (!formData.gender) newErrors.gender = "Gender is required";
      if (!formData.bloodGroup) newErrors.bloodGroup = "Blood group is required";
      
      if (!formData.aadharNo) {
        newErrors.aadharNo = "Aadhar number is required";
      } else if (!validateAadhar(formData.aadharNo)) {
        newErrors.aadharNo = "Invalid Aadhar number (must be 12 digits)";
      }
    }

    if (step === 2) {
      if (!formData.fatherName.trim()) {
        newErrors.fatherName = "Father's name is required";
      }
      
      if (!formData.fatherPhone) {
        newErrors.fatherPhone = "Father's phone is required";
      } else if (!validatePhone(formData.fatherPhone)) {
        newErrors.fatherPhone = "Invalid phone number (10 digits starting with 6-9)";
      }
      
      if (!formData.fatherEmail) {
        newErrors.fatherEmail = "Father's email is required";
      } else if (!validateEmail(formData.fatherEmail)) {
        newErrors.fatherEmail = "Invalid email address";
      }
      
      if (!formData.motherName.trim()) {
        newErrors.motherName = "Mother's name is required";
      }
    }

    if (step === 3) {
      if (!formData.address.trim()) {
        newErrors.address = "Address is required";
      } else if (formData.address.length < 10) {
        newErrors.address = "Address must be at least 10 characters";
      }
      
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.state) newErrors.state = "State is required";
      
      if (!formData.pincode) {
        newErrors.pincode = "Pincode is required";
      } else if (!/^\d{6}$/.test(formData.pincode)) {
        newErrors.pincode = "Invalid pincode (must be 6 digits)";
      }
    }

    if (step === 4) {
      if (!formData.classApplying) newErrors.classApplying = "Class is required";
      if (!formData.previousSchool.trim()) {
        newErrors.previousSchool = "Previous school is required";
      }
      
      if (formData.lastPercentage) {
        const percentage = parseFloat(formData.lastPercentage);
        if (isNaN(percentage) || percentage < 0 || percentage > 100) {
          newErrors.lastPercentage = "Invalid percentage (0-100)";
        }
      }
    }

    if (step === 5) {
      if (formData.documents.length === 0) {
        newErrors.documents = "Please upload at least one document";
      }
    }

    setErrors(newErrors);
    
    // Show toast for errors
    if (Object.keys(newErrors).length > 0) {
      toast.error("Please fix the errors before proceeding");
    }
    
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
      setErrors({});
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setErrors({});
  };

  const handleSubmit = async () => {
    if (validateStep(currentStep)) {
      setIsSubmitting(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const appId = `SCH${Date.now().toString().slice(-8)}`;
      setApplicationId(appId);
      setIsSubmitted(true);
      setIsSubmitting(false);
      
      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      toast.success("Application submitted successfully!");
    }
  };

  const handleDownloadPDF = () => {
    toast.success("Application PDF downloaded!");
  };

  const handlePrint = () => {
    window.print();
    toast.success("Print dialog opened");
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
          >
            <Card className="shadow-2xl">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  {/* Success Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                      <CheckCircle2 className="h-16 w-16 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  
                  <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Application Submitted Successfully!
                  </h1>
                  
                  <p className="text-muted-foreground mb-8 text-lg">
                    Your application has been received. Please note down your application ID for future reference.
                  </p>

                  {/* Application ID Card */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-8 rounded-xl mb-8 border-2 border-blue-200 dark:border-blue-800">
                    <div className="text-sm text-muted-foreground mb-2 font-medium">Application ID</div>
                    <div className="text-5xl font-bold text-primary mb-4">{applicationId}</div>
                    <Badge className="bg-green-500 text-white">Verified</Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap justify-center gap-4 mb-8">
                    <Button onClick={handleDownloadPDF} size="lg">
                      <Download className="h-5 w-5 mr-2" />
                      Download PDF
                    </Button>
                    <Button onClick={handlePrint} variant="outline" size="lg">
                      <Printer className="h-5 w-5 mr-2" />
                      Print
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <a href={`mailto:admission@schoolecosystem.edu?subject=Application ${applicationId}`}>
                        <Mail className="h-5 w-5 mr-2" />
                        Email Copy
                      </a>
                    </Button>
                  </div>

                  {/* Next Steps */}
                  <div className="space-y-4 mb-8 text-left max-w-2xl mx-auto">
                    <h3 className="font-bold text-xl text-center mb-4">What's Next?</h3>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                        1
                      </div>
                      <div>
                        <div className="font-semibold">Application Review</div>
                        <div className="text-sm text-muted-foreground">
                          Our admissions team will review your application within 2-3 business days
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                        2
                      </div>
                      <div>
                        <div className="font-semibold">Document Verification</div>
                        <div className="text-sm text-muted-foreground">
                          We'll verify all submitted documents and may contact you if additional information is needed
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                        3
                      </div>
                      <div>
                        <div className="font-semibold">Interview Invitation</div>
                        <div className="text-sm text-muted-foreground">
                          You'll receive an email with the interview schedule within 5-7 business days
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                        4
                      </div>
                      <div>
                        <div className="font-semibold">Final Decision</div>
                        <div className="text-sm text-muted-foreground">
                          After the interview, you'll receive the admission decision within 2-3 days
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-lg mb-8">
                    <h4 className="font-semibold mb-3">Need Help?</h4>
                    <div className="space-y-2 text-sm">
                      <div>📧 Email: admission@schoolecosystem.edu</div>
                      <div>📞 Phone: +91 98765 43210</div>
                      <div>⏰ Office Hours: Mon-Fri, 8:00 AM - 4:00 PM</div>
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button variant="outline" asChild size="lg">
                      <Link to="/">Back to Home</Link>
                    </Button>
                    <Button asChild size="lg">
                      <Link to="/admission">Track Application</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-accent">Online Registration</Badge>
            <h1 className="text-4xl font-bold mb-4">Admission Form 2026-27</h1>
            <p className="text-muted-foreground">Please fill in all the required details</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={`flex items-center justify-center w-10 h-10 rounded-full ${
                    step <= currentStep ? 'bg-accent text-white' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step < currentStep ? <CheckCircle2 className="h-5 w-5" /> : step}
                </div>
              ))}
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Student Info</span>
              <span>Parent Details</span>
              <span>Address</span>
              <span>Academic</span>
              <span>Documents</span>
            </div>
          </div>

          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>
                {currentStep === 1 && "Step 1: Student Information"}
                {currentStep === 2 && "Step 2: Parent/Guardian Details"}
                {currentStep === 3 && "Step 3: Address Information"}
                {currentStep === 4 && "Step 4: Academic Details"}
                {currentStep === 5 && "Step 5: Upload Documents"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Step 1: Student Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="studentName">Student Full Name *</Label>
                    <Input
                      id="studentName"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="Enter full name"
                      className={errors.studentName ? "border-destructive" : ""}
                    />
                    {errors.studentName && (
                      <div className="flex items-center text-destructive text-sm mt-1">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.studentName}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dob">Date of Birth *</Label>
                      <Input
                        id="dob"
                        type="date"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className={errors.dob ? "border-destructive" : ""}
                      />
                      {errors.dob && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.dob}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="gender">Gender *</Label>
                      <Select
                        value={formData.gender}
                        onValueChange={(value) => setFormData({ ...formData, gender: value })}
                      >
                        <SelectTrigger className={errors.gender ? "border-destructive" : ""}>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.gender && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.gender}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="bloodGroup">Blood Group *</Label>
                      <Select
                        value={formData.bloodGroup}
                        onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
                      >
                        <SelectTrigger className={errors.bloodGroup ? "border-destructive" : ""}>
                          <SelectValue placeholder="Select blood group" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="a+">A+</SelectItem>
                          <SelectItem value="a-">A-</SelectItem>
                          <SelectItem value="b+">B+</SelectItem>
                          <SelectItem value="b-">B-</SelectItem>
                          <SelectItem value="o+">O+</SelectItem>
                          <SelectItem value="o-">O-</SelectItem>
                          <SelectItem value="ab+">AB+</SelectItem>
                          <SelectItem value="ab-">AB-</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.bloodGroup && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.bloodGroup}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="aadharNo">Aadhar Number</Label>
                      <Input
                        id="aadharNo"
                        value={formData.aadharNo}
                        onChange={(e) => setFormData({ ...formData, aadharNo: e.target.value })}
                        placeholder="XXXX XXXX XXXX"
                        maxLength={12}
                        className={errors.aadharNo ? "border-destructive" : ""}
                      />
                      {errors.aadharNo && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.aadharNo}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Parent Details */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Father's Details</h3>
                    <div>
                      <Label htmlFor="fatherName">Father's Full Name *</Label>
                      <Input
                        id="fatherName"
                        value={formData.fatherName}
                        onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                        placeholder="Enter father's name"
                        className={errors.fatherName ? "border-destructive" : ""}
                      />
                      {errors.fatherName && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.fatherName}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fatherOccupation">Occupation</Label>
                        <Input
                          id="fatherOccupation"
                          value={formData.fatherOccupation}
                          onChange={(e) => setFormData({ ...formData, fatherOccupation: e.target.value })}
                          placeholder="Enter occupation"
                        />
                      </div>
                      <div>
                        <Label htmlFor="fatherPhone">Phone Number *</Label>
                        <Input
                          id="fatherPhone"
                          type="tel"
                          value={formData.fatherPhone}
                          onChange={(e) => setFormData({ ...formData, fatherPhone: e.target.value })}
                          placeholder="Enter phone number"
                          className={errors.fatherPhone ? "border-destructive" : ""}
                        />
                        {errors.fatherPhone && (
                          <div className="flex items-center text-destructive text-sm mt-1">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.fatherPhone}
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="fatherEmail">Email Address *</Label>
                      <Input
                        id="fatherEmail"
                        type="email"
                        value={formData.fatherEmail}
                        onChange={(e) => setFormData({ ...formData, fatherEmail: e.target.value })}
                        placeholder="Enter email address"
                        className={errors.fatherEmail ? "border-destructive" : ""}
                      />
                      {errors.fatherEmail && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.fatherEmail}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Mother's Details</h3>
                    <div>
                      <Label htmlFor="motherName">Mother's Full Name *</Label>
                      <Input
                        id="motherName"
                        value={formData.motherName}
                        onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                        placeholder="Enter mother's name"
                        className={errors.motherName ? "border-destructive" : ""}
                      />
                      {errors.motherName && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.motherName}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="motherOccupation">Occupation</Label>
                        <Input
                          id="motherOccupation"
                          value={formData.motherOccupation}
                          onChange={(e) => setFormData({ ...formData, motherOccupation: e.target.value })}
                          placeholder="Enter occupation"
                        />
                      </div>
                      <div>
                        <Label htmlFor="motherPhone">Phone Number</Label>
                        <Input
                          id="motherPhone"
                          type="tel"
                          value={formData.motherPhone}
                          onChange={(e) => setFormData({ ...formData, motherPhone: e.target.value })}
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="motherEmail">Email Address</Label>
                      <Input
                        id="motherEmail"
                        type="email"
                        value={formData.motherEmail}
                        onChange={(e) => setFormData({ ...formData, motherEmail: e.target.value })}
                        placeholder="Enter email address"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Address */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Permanent Address *</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Enter complete address"
                      rows={3}
                      className={errors.address ? "border-destructive" : ""}
                    />
                    {errors.address && (
                      <div className="flex items-center text-destructive text-sm mt-1">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.address}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Enter city"
                        className={errors.city ? "border-destructive" : ""}
                      />
                      {errors.city && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.city}
                        </div>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        placeholder="Enter state"
                        className={errors.state ? "border-destructive" : ""}
                      />
                      {errors.state && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.state}
                        </div>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        placeholder="Enter pincode"
                        maxLength={6}
                        className={errors.pincode ? "border-destructive" : ""}
                      />
                      {errors.pincode && (
                        <div className="flex items-center text-destructive text-sm mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.pincode}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Academic Details */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="classApplying">Class Applying For *</Label>
                    <Select
                      value={formData.classApplying}
                      onValueChange={(value) => setFormData({ ...formData, classApplying: value })}
                    >
                      <SelectTrigger className={errors.classApplying ? "border-destructive" : ""}>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nursery">Nursery</SelectItem>
                        <SelectItem value="kg">KG</SelectItem>
                        <SelectItem value="1">Class 1</SelectItem>
                        <SelectItem value="2">Class 2</SelectItem>
                        <SelectItem value="3">Class 3</SelectItem>
                        <SelectItem value="4">Class 4</SelectItem>
                        <SelectItem value="5">Class 5</SelectItem>
                        <SelectItem value="6">Class 6</SelectItem>
                        <SelectItem value="7">Class 7</SelectItem>
                        <SelectItem value="8">Class 8</SelectItem>
                        <SelectItem value="9">Class 9</SelectItem>
                        <SelectItem value="10">Class 10</SelectItem>
                        <SelectItem value="11">Class 11</SelectItem>
                        <SelectItem value="12">Class 12</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.classApplying && (
                      <div className="flex items-center text-destructive text-sm mt-1">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.classApplying}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="previousSchool">Previous School Name *</Label>
                    <Input
                      id="previousSchool"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      placeholder="Enter previous school name (or write 'First Time' if new student)"
                      className={errors.previousSchool ? "border-destructive" : ""}
                    />
                    {errors.previousSchool && (
                      <div className="flex items-center text-destructive text-sm mt-1">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.previousSchool}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="lastPercentage">Last Year Percentage (if applicable)</Label>
                    <Input
                      id="lastPercentage"
                      type="number"
                      value={formData.lastPercentage}
                      onChange={(e) => setFormData({ ...formData, lastPercentage: e.target.value })}
                      placeholder="Enter percentage"
                      max={100}
                      className={errors.lastPercentage ? "border-destructive" : ""}
                    />
                    {errors.lastPercentage && (
                      <div className="flex items-center text-destructive text-sm mt-1">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.lastPercentage}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 5: Documents */}
              {currentStep === 5 && (
                <div className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg mb-4">
                    <p className="text-sm text-muted-foreground">
                      Please upload clear scanned copies of the following documents (PDF or Image files, max 2MB each)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="birthCertificate">Birth Certificate *</Label>
                    <FileUpload
                      id="birthCertificate"
                      onFileChange={(file) => {
                        setFormData({ ...formData, documents: [...formData.documents, file] });
                      }}
                      accept="application/pdf, image/jpeg, image/png"
                      maxFileSize={2 * 1024 * 1024}
                    />
                  </div>

                  <div>
                    <Label htmlFor="photo">Student Photograph *</Label>
                    <FileUpload
                      id="photo"
                      onFileChange={(file) => {
                        setFormData({ ...formData, documents: [...formData.documents, file] });
                      }}
                      accept="image/jpeg, image/png"
                      maxFileSize={2 * 1024 * 1024}
                    />
                  </div>

                  <div>
                    <Label htmlFor="previousMarksheet">Previous Year Marksheet (if applicable)</Label>
                    <FileUpload
                      id="previousMarksheet"
                      onFileChange={(file) => {
                        setFormData({ ...formData, documents: [...formData.documents, file] });
                      }}
                      accept="application/pdf, image/jpeg, image/png"
                      maxFileSize={2 * 1024 * 1024}
                    />
                  </div>

                  <div>
                    <Label htmlFor="transferCertificate">Transfer Certificate (if applicable)</Label>
                    <FileUpload
                      id="transferCertificate"
                      onFileChange={(file) => {
                        setFormData({ ...formData, documents: [...formData.documents, file] });
                      }}
                      accept="application/pdf, image/jpeg, image/png"
                      maxFileSize={2 * 1024 * 1024}
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                {currentStep < totalSteps ? (
                  <Button onClick={handleNext}>
                    Next
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="bg-success hover:bg-success/90" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}