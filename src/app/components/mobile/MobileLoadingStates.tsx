import { motion } from "motion/react";
import { Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent } from "../ui/card";

// Splash Screen Loading
export function SplashLoading() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary to-accent flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center text-white"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
        />
        <h2 className="text-2xl font-bold">School App</h2>
        <p className="text-white/80 mt-2">Loading...</p>
      </motion.div>
    </div>
  );
}

// Skeleton Card Loading
export function SkeletonCard() {
  return (
    <Card className="animate-pulse">
      <CardContent className="p-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      </CardContent>
    </Card>
  );
}

// Skeleton List Loading
export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

// Shimmer Effect Card
export function ShimmerCard() {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      </CardContent>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </Card>
  );
}

// Full Screen Loading
export function FullScreenLoading({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

// Inline Loading
export function InlineLoading({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex items-center justify-center py-8">
      <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
      <span className="text-sm text-muted-foreground">{message}</span>
    </div>
  );
}

// Chart Loading Skeleton
export function ChartLoadingSkeleton() {
  return (
    <Card className="animate-pulse">
      <CardContent className="p-4">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4" />
        <div className="h-40 bg-gray-200 dark:bg-gray-700 rounded" />
      </CardContent>
    </Card>
  );
}

// Upload Progress
export function UploadProgress({ progress = 0, fileName = "File" }: { progress?: number; fileName?: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium">{fileName}</p>
          <span className="text-sm text-muted-foreground">{progress}%</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-primary"
          />
        </div>
      </CardContent>
    </Card>
  );
}

// Circular Progress
export function CircularProgress({ progress = 0, size = 80 }: { progress?: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          className="text-gray-200 dark:text-gray-700"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-primary"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold">{progress}%</span>
      </div>
    </div>
  );
}

// Pull to Refresh Loading
export function PullToRefreshLoading() {
  return (
    <div className="flex justify-center py-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      >
        <RefreshCw className="h-6 w-6 text-primary" />
      </motion.div>
    </div>
  );
}

// Load More Loading
export function LoadMoreLoading() {
  return (
    <div className="flex justify-center py-4">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
    </div>
  );
}

// Button Loading State
export function ButtonLoading({ children = "Loading..." }: { children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <Loader2 className="h-4 w-4 animate-spin" />
      <span>{children}</span>
    </div>
  );
}

// Skeleton Stats Grid
export function SkeletonStatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index} className="animate-pulse">
          <CardContent className="p-4">
            <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-lg mb-3" />
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Skeleton Profile Header
export function SkeletonProfileHeader() {
  return (
    <Card className="animate-pulse">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
          <div className="flex-1">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Payment Processing
export function PaymentProcessing() {
  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-50">
      <Card className="max-w-sm mx-4">
        <CardContent className="p-8 text-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </motion.div>
          <h3 className="text-lg font-semibold mb-2">Processing Payment</h3>
          <p className="text-sm text-muted-foreground">Please wait while we process your payment...</p>
          <p className="text-xs text-muted-foreground mt-2">Do not close this window</p>
        </CardContent>
      </Card>
    </div>
  );
}

// Data Syncing Indicator
export function DataSyncing() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
    >
      <Card className="shadow-lg">
        <CardContent className="p-3 flex items-center gap-2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <RefreshCw className="h-4 w-4 text-primary" />
          </motion.div>
          <span className="text-sm font-medium">Syncing data...</span>
        </CardContent>
      </Card>
    </motion.div>
  );
}
