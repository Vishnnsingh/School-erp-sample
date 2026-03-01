import { useState } from "react";

export interface ModuleStates {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  hasPermission: boolean;
  setHasPermission: (permission: boolean) => void;
}

export function useModuleStates(
  initialLoading = false,
  initialPermission = true
): ModuleStates {
  const [isLoading, setIsLoading] = useState(initialLoading);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(initialPermission);

  return {
    isLoading,
    setIsLoading,
    error,
    setError,
    hasPermission,
    setHasPermission,
  };
}
