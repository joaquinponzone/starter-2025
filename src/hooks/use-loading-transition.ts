"use client";

import { useTransition, useEffect, useRef } from "react";
import { useLoadingOverlay } from "@/components/loading-overlay-provider";

/**
 * Custom hook that combines React's useTransition with a global loading overlay.
 * Perfect for routing transitions and other async operations.
 */
export function useLoadingTransition() {
  const [isPending, startTransition] = useTransition();
  const { setLoading } = useLoadingOverlay();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync transition state with loading overlay
  useEffect(() => {
    setLoading(isPending);
    
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    // Set a timeout to force clear loading state if it gets stuck
    if (isPending) {
      timeoutRef.current = setTimeout(() => {
        console.warn("Loading transition timed out, forcing clear");
        setLoading(false);
      }, 10000); // 10 second timeout
    }
  }, [isPending, setLoading]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return [isPending, startTransition] as const;
} 