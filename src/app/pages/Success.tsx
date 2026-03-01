import { useNavigate, useSearchParams } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle, Home, Download, Mail, Calendar } from "lucide-react";
import { motion } from "motion/react";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";

export default function Success() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showConfetti, setShowConfetti] = useState(true);
  
  const type = searchParams.get("type") || "general";
  const reference = searchParams.get("ref") || "REF" + Math.random().toString(36).substr(2, 9).toUpperCase();

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const getSuccessMessage = () => {
    switch (type) {
      case "admission":
        return {
          title: "Application Submitted Successfully!",
          message: "Your admission application has been received. Our team will review it and contact you within 2-3 business days.",
          icon: "🎓",
          actions: [
            { label: "Download Application", icon: Download, action: () => {} },
            { label: "Check Status", icon: Calendar, action: () => navigate("/admission") },
          ],
        };
      case "payment":
        return {
          title: "Payment Successful!",
          message: "Your payment has been processed successfully. A receipt has been sent to your email.",
          icon: "💳",
          actions: [
            { label: "Download Receipt", icon: Download, action: () => {} },
            { label: "View Dashboard", icon: Home, action: () => navigate("/parent/dashboard") },
          ],
        };
      case "contact":
        return {
          title: "Message Sent Successfully!",
          message: "Thank you for contacting us. We'll get back to you within 24 hours.",
          icon: "📧",
          actions: [
            { label: "Back to Home", icon: Home, action: () => navigate("/") },
          ],
        };
      case "career":
        return {
          title: "Application Received!",
          message: "Your job application has been submitted successfully. We'll review your profile and contact you soon.",
          icon: "💼",
          actions: [
            { label: "View Openings", icon: Calendar, action: () => navigate("/careers") },
            { label: "Back to Home", icon: Home, action: () => navigate("/") },
          ],
        };
      default:
        return {
          title: "Success!",
          message: "Your request has been processed successfully.",
          icon: "✅",
          actions: [
            { label: "Back to Home", icon: Home, action: () => navigate("/") },
          ],
        };
    }
  };

  const success = getSuccessMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-2xl">
          <CardContent className="p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 dark:bg-green-900 mb-4">
                <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-6xl mb-4">{success.icon}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="text-3xl font-bold mb-4">{success.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">
                {success.message}
              </p>
            </motion.div>

            {/* Reference Number */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-secondary p-4 rounded-lg mb-8"
            >
              <p className="text-sm text-muted-foreground mb-1">Reference Number</p>
              <p className="text-2xl font-bold font-mono">{reference}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Please save this reference number for future communication
              </p>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              {success.actions.map((action, index) => (
                <Button
                  key={index}
                  size="lg"
                  variant={index === 0 ? "default" : "outline"}
                  onClick={action.action}
                >
                  <action.icon className="h-5 w-5 mr-2" />
                  {action.label}
                </Button>
              ))}
            </motion.div>

            {/* Email Notification */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 pt-6 border-t"
            >
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>A confirmation email has been sent to your registered email address</span>
              </div>
            </motion.div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mt-6"
        >
          <p className="text-sm text-muted-foreground">
            Need help? Contact us at <a href="mailto:support@schoolecosystem.edu" className="text-primary hover:underline">support@schoolecosystem.edu</a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
