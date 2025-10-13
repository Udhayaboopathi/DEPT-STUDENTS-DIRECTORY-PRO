"use client";
import { useState, useEffect } from "react";

interface RefreshIndicatorProps {
  isRefreshing: boolean;
  lastRefresh: Date;
  error: string | null;
  onManualRefresh: () => void;
}

export function RefreshIndicator({ 
  isRefreshing, 
  lastRefresh, 
  error, 
  onManualRefresh 
}: RefreshIndicatorProps) {
  const [timeAgo, setTimeAgo] = useState<string>("");

  useEffect(() => {
    const updateTimeAgo = () => {
      const now = new Date();
      const diffMs = now.getTime() - lastRefresh.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      
      if (diffMins < 1) {
        setTimeAgo("just now");
      } else if (diffMins === 1) {
        setTimeAgo("1 minute ago");
      } else if (diffMins < 60) {
        setTimeAgo(`${diffMins} minutes ago`);
      } else {
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours === 1) {
          setTimeAgo("1 hour ago");
        } else {
          setTimeAgo(`${diffHours} hours ago`);
        }
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [lastRefresh]);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-xs sm:text-sm">
      {/* Status indicator */}
      <div className="flex items-center gap-2">
        {isRefreshing ? (
          <>
            <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-blue-600 font-medium">Refreshing...</span>
          </>
        ) : error ? (
          <>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-red-600 font-medium">Refresh failed</span>
          </>
        ) : (
          <>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-green-600 font-medium">Up to date</span>
          </>
        )}
      </div>

      <div className="flex items-center justify-between sm:gap-3">
        {/* Last refresh time */}
        <span className="text-gray-500 text-xs">
          Updated {timeAgo}
        </span>

        {/* Manual refresh button */}
        <button
          onClick={onManualRefresh}
          disabled={isRefreshing}
          className="px-2 sm:px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 rounded-md transition-colors whitespace-nowrap"
          title="Refresh now"
        >
          {isRefreshing ? "..." : "🔄"}
          <span className="hidden sm:inline ml-1">
            {isRefreshing ? "Refreshing" : "Refresh"}
          </span>
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded w-full sm:max-w-xs truncate" title={error}>
          {error}
        </div>
      )}
    </div>
  );
}

export default RefreshIndicator;