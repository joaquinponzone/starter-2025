"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface LoadingOverlayContextType {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  startLoading: () => void;
  stopLoading: () => void;
}

const LoadingOverlayContext = createContext<LoadingOverlayContextType | undefined>(
  undefined
);

interface LoadingOverlayProviderProps {
  children: React.ReactNode;
}

export function LoadingOverlayProvider({ children }: LoadingOverlayProviderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const startLoading = useCallback(() => {
    setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Clear loading state on route changes
  useEffect(() => {
    setIsLoading(false);
  }, [pathname]);

  // Force clear loading state after a maximum timeout
  useEffect(() => {
    if (isLoading) {
      const timeout = setTimeout(() => {
        console.warn("Loading overlay timed out, forcing clear");
        setIsLoading(false);
      }, 15000); // 15 second maximum timeout

      return () => clearTimeout(timeout);
    }
  }, [isLoading]);

  return (
    <LoadingOverlayContext.Provider
      value={{
        isLoading,
        setLoading,
        startLoading,
        stopLoading,
      }}
    >
      {children}
      
      {/* Loading Overlay */}
      {isLoading && (
        <div
          className={cn(
            "fixed inset-0 z-50 flex items-center justify-center",
            "bg-background/80 backdrop-blur-sm",
            "duration-200 animate-in fade-in-0"
          )}
          style={{ pointerEvents: "all" }} // Prevent all interactions
        >
          <div className="space-y-4 text-center">
            <Loader2 className="mx-auto size-8 animate-spin text-primary" />
            <p className="font-semibold text-muted-foreground">
              Loading...
            </p>
          </div>
        </div>
      )}
    </LoadingOverlayContext.Provider>
  );
}

export function useLoadingOverlay() {
  const context = useContext(LoadingOverlayContext);
  if (context === undefined) {
    throw new Error("useLoadingOverlay must be used within a LoadingOverlayProvider");
  }
  return context;
} 