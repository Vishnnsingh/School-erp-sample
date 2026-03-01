import { ReactNode } from "react";
import { Shield, Loader2, XCircle } from "lucide-react";
import { Button } from "./ui/button";

interface ModuleWrapperProps {
  children: ReactNode;
  isLoading?: boolean;
  error?: string | null;
  hasPermission?: boolean;
  loadingMessage?: string;
  permissionMessage?: string;
}

export function ModuleWrapper({
  children,
  isLoading = false,
  error = null,
  hasPermission = true,
  loadingMessage = "Loading data...",
  permissionMessage = "You don't have permission to access this module.",
}: ModuleWrapperProps) {
  // Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">{loadingMessage}</p>
        </div>
      </div>
    );
  }

  // Permission Denied
  if (!hasPermission) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center max-w-md">
          <Shield className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {permissionMessage}
          </p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center max-w-md">
          <XCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Error Loading Data</h3>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  // Normal State - Render Children
  return <>{children}</>;
}
