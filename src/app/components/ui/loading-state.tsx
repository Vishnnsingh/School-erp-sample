import { cn } from "./utils";
import { LoadingSpinner } from "./loading-spinner";
import { Card, CardContent } from "./card";

interface LoadingStateProps {
  className?: string;
  message?: string;
  fullScreen?: boolean;
  variant?: "default" | "card" | "inline";
}

export function LoadingState({ 
  className, 
  message = "Loading...", 
  fullScreen = false,
  variant = "default" 
}: LoadingStateProps) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4">
          <LoadingSpinner size="xl" />
          <p className="text-lg font-medium text-muted-foreground">{message}</p>
        </div>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <Card className={cn("w-full", className)}>
        <CardContent className="flex flex-col items-center justify-center py-12 gap-4">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-muted-foreground">{message}</p>
        </CardContent>
      </Card>
    );
  }

  if (variant === "inline") {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <LoadingSpinner size="sm" />
        <span className="text-sm text-muted-foreground">{message}</span>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center justify-center py-8 gap-4", className)}>
      <LoadingSpinner size="lg" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
