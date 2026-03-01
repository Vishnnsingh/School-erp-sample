import { motion } from "motion/react";
import { AlertCircle, XCircle, WifiOff, ServerCrash, Lock, FileX, ImageOff, RefreshCw, Home, ChevronLeft } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface ErrorStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

// Generic Error State
export function ErrorState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: ErrorStateProps) {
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
        className="w-24 h-24 rounded-full bg-red-50 dark:bg-red-950 flex items-center justify-center mb-6"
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

// Upload Failed
export function UploadFailed({ onRetry, onCancel }: { onRetry?: () => void; onCancel?: () => void }) {
  return (
    <ErrorState
      icon={<FileX className="h-12 w-12 text-red-600" />}
      title="Upload Failed"
      description="We couldn't upload your file. Please check your connection and try again."
      actionLabel="Try Again"
      onAction={onRetry}
      secondaryActionLabel="Cancel"
      onSecondaryAction={onCancel}
    />
  );
}

// Payment Failed
export function PaymentFailed({ onRetry, onContactSupport }: { onRetry?: () => void; onContactSupport?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.5 }}
        className="w-24 h-24 rounded-full bg-red-50 dark:bg-red-950 flex items-center justify-center mb-6"
      >
        <XCircle className="h-12 w-12 text-red-600" />
      </motion.div>
      <h2 className="text-xl font-bold mb-2 text-red-600">Payment Failed</h2>
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">
        Your payment couldn't be processed. Please try again or contact support if the problem persists.
      </p>
      <div className="flex flex-col gap-2 w-full max-w-xs">
        <Button onClick={onRetry} className="w-full">
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </Button>
        <Button onClick={onContactSupport} variant="outline" className="w-full">
          Contact Support
        </Button>
      </div>
    </motion.div>
  );
}

// Network Error
export function NetworkError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorState
      icon={<WifiOff className="h-12 w-12 text-red-600" />}
      title="Connection Error"
      description="We're having trouble connecting to the server. Please check your internet connection."
      actionLabel="Retry"
      onAction={onRetry}
    />
  );
}

// Server Error (500)
export function ServerError({ onRetry, onGoHome }: { onRetry?: () => void; onGoHome?: () => void }) {
  return (
    <ErrorState
      icon={<ServerCrash className="h-12 w-12 text-red-600" />}
      title="Server Error"
      description="Something went wrong on our end. We're working to fix it. Please try again later."
      actionLabel="Try Again"
      onAction={onRetry}
      secondaryActionLabel="Go Home"
      onSecondaryAction={onGoHome}
    />
  );
}

// Authentication Error
export function AuthenticationError({ onLogin }: { onLogin?: () => void }) {
  return (
    <ErrorState
      icon={<Lock className="h-12 w-12 text-red-600" />}
      title="Authentication Required"
      description="Your session has expired. Please log in again to continue."
      actionLabel="Log In"
      onAction={onLogin}
    />
  );
}

// Permission Denied
export function PermissionDenied({ onGoBack }: { onGoBack?: () => void }) {
  return (
    <ErrorState
      icon={<Lock className="h-12 w-12 text-red-600" />}
      title="Access Denied"
      description="You don't have permission to access this content. Please contact your administrator."
      actionLabel="Go Back"
      onAction={onGoBack}
    />
  );
}

// File Too Large
export function FileTooLarge({ maxSize = "5MB", onTryAgain }: { maxSize?: string; onTryAgain?: () => void }) {
  return (
    <ErrorState
      icon={<FileX className="h-12 w-12 text-orange-600" />}
      title="File Too Large"
      description={`The file you're trying to upload is too large. Maximum file size is ${maxSize}.`}
      actionLabel="Choose Another File"
      onAction={onTryAgain}
    />
  );
}

// Invalid Format
export function InvalidFormat({ allowedFormats = "PDF, JPG, PNG", onTryAgain }: { allowedFormats?: string; onTryAgain?: () => void }) {
  return (
    <ErrorState
      icon={<FileX className="h-12 w-12 text-orange-600" />}
      title="Invalid File Format"
      description={`Please upload a valid file. Allowed formats: ${allowedFormats}`}
      actionLabel="Choose Another File"
      onAction={onTryAgain}
    />
  );
}

// Session Expired
export function SessionExpired({ onLogin }: { onLogin?: () => void }) {
  return (
    <ErrorState
      icon={<AlertCircle className="h-12 w-12 text-orange-600" />}
      title="Session Expired"
      description="Your session has expired for security reasons. Please log in again."
      actionLabel="Log In Again"
      onAction={onLogin}
    />
  );
}

// Generic API Error
export function APIError({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <ErrorState
      icon={<XCircle className="h-12 w-12 text-red-600" />}
      title="Something Went Wrong"
      description={message || "An error occurred while processing your request. Please try again."}
      actionLabel="Retry"
      onAction={onRetry}
    />
  );
}

// Inline Error Alert
export function InlineError({ title, message, onDismiss }: { title?: string; message: string; onDismiss?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <Alert variant="destructive" className="mb-4">
        <AlertCircle className="h-4 w-4" />
        {title && <AlertTitle>{title}</AlertTitle>}
        <AlertDescription className="flex items-center justify-between">
          <span>{message}</span>
          {onDismiss && (
            <Button variant="ghost" size="sm" onClick={onDismiss} className="h-6 px-2">
              Dismiss
            </Button>
          )}
        </AlertDescription>
      </Alert>
    </motion.div>
  );
}

// Error Banner (Top)
export function ErrorBanner({ message, onRetry, onDismiss }: { message: string; onRetry?: () => void; onDismiss?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed top-0 left-0 right-0 z-50 max-w-md mx-auto"
    >
      <div className="bg-red-600 text-white p-4 m-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1">
            <AlertCircle className="h-5 w-5" />
            <p className="text-sm font-medium">{message}</p>
          </div>
          <div className="flex items-center gap-2">
            {onRetry && (
              <Button variant="ghost" size="sm" onClick={onRetry} className="text-white hover:bg-white/20 h-8 px-2">
                Retry
              </Button>
            )}
            {onDismiss && (
              <Button variant="ghost" size="icon" onClick={onDismiss} className="text-white hover:bg-white/20 h-8 w-8">
                <XCircle className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Error Card (Inline)
export function ErrorCard({ title, message, onRetry }: { title: string; message: string; onRetry?: () => void }) {
  return (
    <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-red-900 dark:text-red-100 mb-1">{title}</h4>
            <p className="text-sm text-red-800 dark:text-red-200 mb-3">{message}</p>
            {onRetry && (
              <Button variant="outline" size="sm" onClick={onRetry} className="border-red-300 dark:border-red-700">
                <RefreshCw className="h-3 w-3 mr-2" />
                Try Again
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Image Load Error
export function ImageLoadError() {
  return (
    <div className="flex items-center justify-center w-full h-full bg-muted rounded-lg">
      <ImageOff className="h-8 w-8 text-muted-foreground" />
    </div>
  );
}

// 404 Error
export function NotFoundError({ onGoHome }: { onGoHome?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring" }}
        className="text-9xl font-bold text-primary mb-4"
      >
        404
      </motion.div>
      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
      <p className="text-muted-foreground mb-6 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      {onGoHome && (
        <Button onClick={onGoHome} size="lg">
          <Home className="h-4 w-4 mr-2" />
          Go to Home
        </Button>
      )}
    </div>
  );
}

// Rate Limit Error
export function RateLimitError({ retryAfter = 60 }: { retryAfter?: number }) {
  return (
    <ErrorState
      icon={<AlertCircle className="h-12 w-12 text-orange-600" />}
      title="Too Many Attempts"
      description={`You've made too many requests. Please wait ${retryAfter} seconds before trying again.`}
    />
  );
}

// Validation Error
export function ValidationError({ errors }: { errors: string[] }) {
  return (
    <Card className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Please fix the following errors:</h4>
            <ul className="list-disc list-inside space-y-1">
              {errors.map((error, index) => (
                <li key={index} className="text-sm text-orange-800 dark:text-orange-200">
                  {error}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
