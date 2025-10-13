"use client";
import { useState, useEffect, useCallback } from "react";
import type { StudentsResponse } from "@/lib/types";

interface UseAutoRefreshDataProps {
  initialData: StudentsResponse;
  refreshIntervalMs?: number;
}

export function useAutoRefreshData({ 
  initialData, 
  refreshIntervalMs = 5 * 60 * 1000 // 5 minutes default
}: UseAutoRefreshDataProps) {
  // Ensure initialData has the correct structure
  const safeInitialData = initialData || {
    students: [],
    counts: { total: 0, byDepartment: { "M.Sc CS": 0, MCA: 0, "M.Sc DS": 0 } }
  };
  
  const [data, setData] = useState<StudentsResponse>(safeInitialData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [error, setError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    if (isRefreshing) return; // Prevent multiple simultaneous requests
    
    setIsRefreshing(true);
    setError(null);
    
    try {
      const response = await fetch('/api/debug-students', {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
      }

      const newData: StudentsResponse = await response.json();
      setData(newData);
      setLastRefresh(new Date());
      
      console.log(`✅ Data refreshed successfully at ${new Date().toLocaleTimeString()}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('❌ Failed to refresh data:', errorMessage);
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing]);

  // Set up automatic refresh interval
  useEffect(() => {
    const interval = setInterval(() => {
      console.log(`🔄 Auto-refreshing data every ${refreshIntervalMs / 1000 / 60} minutes...`);
      refreshData();
    }, refreshIntervalMs);

    return () => clearInterval(interval);
  }, [refreshData, refreshIntervalMs]);

  // Manual refresh function
  const manualRefresh = useCallback(() => {
    console.log('🔄 Manual refresh triggered...');
    refreshData();
  }, [refreshData]);

  return {
    data,
    isRefreshing,
    lastRefresh,
    error,
    manualRefresh,
  };
}

export default useAutoRefreshData;