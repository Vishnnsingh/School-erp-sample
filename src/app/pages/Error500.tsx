import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { AlertTriangle, Home, RefreshCw, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function Error500() {
  const navigate = useNavigate();

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="p-12 text-center shadow-2xl">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-100 dark:bg-red-900 mb-6"
          >
            <AlertTriangle className="h-16 w-16 text-red-600 dark:text-red-400" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-6xl font-bold text-red-600 dark:text-red-400 mb-4">500</h1>
            <h2 className="text-3xl font-bold mb-4">Internal Server Error</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Oops! Something went wrong on our end. We're working to fix the issue. 
              Please try again later or contact support if the problem persists.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" onClick={handleRefresh}>
              <RefreshCw className="h-5 w-5 mr-2" />
              Try Again
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/")}>
              <Home className="h-5 w-5 mr-2" />
              Go Home
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/contact")}>
              <Mail className="h-5 w-5 mr-2" />
              Contact Support
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 pt-8 border-t"
          >
            <p className="text-sm text-muted-foreground">
              Error ID: ERR-{Date.now().toString(36).toUpperCase()}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Please include this error ID when contacting support
            </p>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
}
