import { motion } from "motion/react";
import { BookOpen, Bell, MessageSquare, Award, Calendar, IndianRupee, Search, Wifi, CloudOff, FileQuestion, Users, Trophy, Star, CheckCircle } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

// Generic Empty State Component
export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6"
      >
        {icon}
      </motion.div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">{description}</p>
      {actionLabel && onAction && (
        <div className="flex flex-col gap-2 w-full max-w-xs">
          <Button onClick={onAction} className="w-full">
            {actionLabel}
          </Button>
          {secondaryActionLabel && onSecondaryAction && (
            <Button onClick={onSecondaryAction} variant="outline" className="w-full">
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
}

// No Homework
export function NoHomework({ onRefresh }: { onRefresh?: () => void }) {
  return (
    <EmptyState
      icon={<CheckCircle className="h-12 w-12 text-green-600" />}
      title="All Done! 🎉"
      description="Great job! You've completed all your homework. Take a well-deserved break!"
      actionLabel="Refresh"
      onAction={onRefresh}
    />
  );
}

// No Pending Homework
export function NoPendingHomework() {
  return (
    <EmptyState
      icon={<BookOpen className="h-12 w-12 text-muted-foreground" />}
      title="No Homework Assigned"
      description="No homework has been assigned yet. Check back later for new assignments."
    />
  );
}

// No Results
export function NoResults() {
  return (
    <EmptyState
      icon={<Trophy className="h-12 w-12 text-muted-foreground" />}
      title="No Results Yet"
      description="Exam results haven't been published yet. We'll notify you when they're available."
    />
  );
}

// No Notifications
export function NoNotifications() {
  return (
    <EmptyState
      icon={<Bell className="h-12 w-12 text-muted-foreground" />}
      title="No Notifications"
      description="You're all caught up! We'll notify you when there's something new."
    />
  );
}

// No Messages
export function NoMessages({ onStartChat }: { onStartChat?: () => void }) {
  return (
    <EmptyState
      icon={<MessageSquare className="h-12 w-12 text-muted-foreground" />}
      title="No Messages Yet"
      description="Start a conversation with your teachers to ask questions or get help."
      actionLabel="Start New Chat"
      onAction={onStartChat}
    />
  );
}

// No Badges
export function NoBadges() {
  return (
    <EmptyState
      icon={<Award className="h-12 w-12 text-muted-foreground" />}
      title="No Badges Earned Yet"
      description="Complete homework, attend classes, and perform well to earn exciting badges!"
    />
  );
}

// No Attendance Records
export function NoAttendance() {
  return (
    <EmptyState
      icon={<Calendar className="h-12 w-12 text-muted-foreground" />}
      title="No Attendance Records"
      description="Attendance data is not available yet. Please check back later."
    />
  );
}

// No Payment History
export function NoPaymentHistory() {
  return (
    <EmptyState
      icon={<IndianRupee className="h-12 w-12 text-muted-foreground" />}
      title="No Payment History"
      description="No payment transactions found. Your payment history will appear here once you make a payment."
    />
  );
}

// No Search Results
export function NoSearchResults({ query, onClear }: { query?: string; onClear?: () => void }) {
  return (
    <EmptyState
      icon={<Search className="h-12 w-12 text-muted-foreground" />}
      title="No Results Found"
      description={query ? `No results found for "${query}". Try a different search term.` : "No results found. Try adjusting your search."}
      actionLabel="Clear Search"
      onAction={onClear}
    />
  );
}

// No Internet Connection
export function NoInternet({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyState
      icon={<CloudOff className="h-12 w-12 text-red-600" />}
      title="No Internet Connection"
      description="Please check your internet connection and try again."
      actionLabel="Retry"
      onAction={onRetry}
    />
  );
}

// Offline Mode
export function OfflineMode() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-4"
    >
      <div className="flex items-center gap-3">
        <Wifi className="h-5 w-5 text-orange-600" />
        <div>
          <p className="font-semibold text-orange-900 dark:text-orange-100">You're Offline</p>
          <p className="text-sm text-orange-800 dark:text-orange-200">Some features may be limited</p>
        </div>
      </div>
    </motion.div>
  );
}

// No Data Available
export function NoData({ onRefresh }: { onRefresh?: () => void }) {
  return (
    <EmptyState
      icon={<FileQuestion className="h-12 w-12 text-muted-foreground" />}
      title="No Data Available"
      description="Data is not available at the moment. Please try again later."
      actionLabel="Refresh"
      onAction={onRefresh}
    />
  );
}

// Coming Soon
export function ComingSoon() {
  return (
    <EmptyState
      icon={<Star className="h-12 w-12 text-yellow-500" />}
      title="Coming Soon!"
      description="This feature is under development. Stay tuned for updates!"
    />
  );
}

// Empty State Card (Compact)
export function EmptyStateCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) {
  return (
    <Card>
      <CardContent className="p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
        <h4 className="font-semibold mb-2">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

// First Time User Welcome
export function FirstTimeWelcome({ onGetStarted }: { onGetStarted?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <motion.div
        initial={{ rotate: -10 }}
        animate={{ rotate: 0 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="text-6xl mb-6"
      >
        👋
      </motion.div>
      <h2 className="text-2xl font-bold mb-2">Welcome!</h2>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Let's get you started with your learning journey. Explore your dashboard and discover all the amazing features.
      </p>
      {onGetStarted && (
        <Button onClick={onGetStarted} size="lg" className="w-full max-w-xs">
          Get Started
        </Button>
      )}
    </motion.div>
  );
}

// Empty List with Illustration
export function EmptyListIllustration({ type = "homework" }: { type?: string }) {
  const illustrations = {
    homework: { icon: <BookOpen className="h-16 w-16" />, color: "text-orange-500" },
    messages: { icon: <MessageSquare className="h-16 w-16" />, color: "text-blue-500" },
    notifications: { icon: <Bell className="h-16 w-16" />, color: "text-purple-500" },
    results: { icon: <Trophy className="h-16 w-16" />, color: "text-yellow-500" },
    badges: { icon: <Award className="h-16 w-16" />, color: "text-green-500" },
  };

  const config = illustrations[type as keyof typeof illustrations] || illustrations.homework;

  return (
    <div className="flex items-center justify-center py-16">
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`${config.color} opacity-20`}
      >
        {config.icon}
      </motion.div>
    </div>
  );
}

// Maintenance Mode
export function MaintenanceMode() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-6xl mb-6"
      >
        🔧
      </motion.div>
      <h2 className="text-2xl font-bold mb-2">Under Maintenance</h2>
      <p className="text-muted-foreground mb-4 max-w-sm">
        We're currently performing maintenance. We'll be back shortly!
      </p>
      <p className="text-sm text-muted-foreground">
        Expected completion: In 30 minutes
      </p>
    </div>
  );
}
