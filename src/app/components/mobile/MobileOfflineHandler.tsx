import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WifiOff, Wifi, RefreshCw } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { toast } from "sonner";

// Offline Detection Hook
export function useOfflineDetection() {
  const [isOnline, setIsOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (wasOffline) {
        toast.success("Back online! Syncing data...", {
          icon: "🌐",
        });
        setWasOffline(false);
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      setWasOffline(true);
      toast.error("You're offline. Some features may be limited.", {
        icon: "📡",
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [wasOffline]);

  return { isOnline, wasOffline };
}

// Offline Banner Component
export function OfflineBanner() {
  const { isOnline } = useOfflineDetection();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-0 left-0 right-0 z-50 max-w-md mx-auto"
        >
          <div className="bg-orange-600 text-white px-4 py-3 m-4 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <WifiOff className="h-5 w-5" />
              <div className="flex-1">
                <p className="text-sm font-medium">You're offline</p>
                <p className="text-xs opacity-90">Some features may be limited</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Offline Indicator (Small)
export function OfflineIndicator() {
  const { isOnline } = useOfflineDetection();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          className="fixed top-4 right-4 z-50"
        >
          <div className="w-3 h-3 rounded-full bg-orange-600 animate-pulse" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Reconnecting Overlay
export function ReconnectingOverlay({ isReconnecting }: { isReconnecting: boolean }) {
  return (
    <AnimatePresence>
      {isReconnecting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <Card>
            <CardContent className="p-6 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3"
              >
                <RefreshCw className="h-6 w-6 text-primary" />
              </motion.div>
              <p className="font-medium">Reconnecting...</p>
              <p className="text-sm text-muted-foreground mt-1">Please wait</p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Connection Status Badge
export function ConnectionStatusBadge() {
  const { isOnline } = useOfflineDetection();

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
      isOnline 
        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" 
        : "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
    }`}>
      {isOnline ? (
        <>
          <Wifi className="h-3 w-3" />
          <span>Online</span>
        </>
      ) : (
        <>
          <WifiOff className="h-3 w-3" />
          <span>Offline</span>
        </>
      )}
    </div>
  );
}

// Full Screen Offline State
export function OfflineScreen({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring" }}
        className="w-24 h-24 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center mb-6"
      >
        <WifiOff className="h-12 w-12 text-orange-600 dark:text-orange-300" />
      </motion.div>
      <h2 className="text-2xl font-bold mb-2">No Internet Connection</h2>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Please check your internet connection and try again.
      </p>
      {onRetry && (
        <Button onClick={onRetry} size="lg">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
      )}
    </div>
  );
}

// Sync Status Indicator
export function SyncStatusIndicator({ isSyncing }: { isSyncing: boolean }) {
  return (
    <AnimatePresence>
      {isSyncing && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="fixed bottom-20 right-4 z-40"
        >
          <Card className="shadow-lg">
            <CardContent className="p-3 flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <RefreshCw className="h-4 w-4 text-primary" />
              </motion.div>
              <span className="text-sm font-medium">Syncing...</span>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Offline Mode Card
export function OfflineModeCard() {
  const { isOnline } = useOfflineDetection();

  if (isOnline) return null;

  return (
    <Card className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950 mb-4">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <WifiOff className="h-5 w-5 text-orange-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-1">
              You're in Offline Mode
            </h4>
            <p className="text-sm text-orange-800 dark:text-orange-200">
              You can still view previously loaded content. New data will sync when you're back online.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Network Quality Indicator
export function NetworkQualityIndicator() {
  const { isOnline } = useOfflineDetection();
  const [quality, setQuality] = useState<"good" | "fair" | "poor">("good");

  useEffect(() => {
    if (!isOnline) {
      setQuality("poor");
      return;
    }

    // Simulate network quality check (in real app, use navigator.connection)
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    
    if (connection) {
      const updateQuality = () => {
        const effectiveType = connection.effectiveType;
        if (effectiveType === "4g") setQuality("good");
        else if (effectiveType === "3g") setQuality("fair");
        else setQuality("poor");
      };

      updateQuality();
      connection.addEventListener("change", updateQuality);

      return () => {
        connection.removeEventListener("change", updateQuality);
      };
    }
  }, [isOnline]);

  const colors = {
    good: "bg-green-500",
    fair: "bg-yellow-500",
    poor: "bg-red-500",
  };

  return (
    <div className="flex items-center gap-1">
      <div className={`w-1 h-3 rounded-full ${quality === "poor" ? colors.poor : colors.good}`} />
      <div className={`w-1 h-4 rounded-full ${quality === "fair" || quality === "good" ? colors[quality] : "bg-gray-300 dark:bg-gray-700"}`} />
      <div className={`w-1 h-5 rounded-full ${quality === "good" ? colors.good : "bg-gray-300 dark:bg-gray-700"}`} />
    </div>
  );
}

// Wrapper component that handles offline detection globally
export function OfflineHandler({ children }: { children: React.ReactNode }) {
  const { isOnline } = useOfflineDetection();

  return (
    <>
      <OfflineBanner />
      {children}
    </>
  );
}
