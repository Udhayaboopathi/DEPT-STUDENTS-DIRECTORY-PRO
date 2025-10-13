"use client";
import { useState, useMemo } from "react";
import { useAutoRefreshData } from "@/lib/useAutoRefreshData";
import { filterByDepartment, filterByQuery, sortStudents, groupByDomain, buildQS } from "@/lib/clientUtils";
import type { Department, Student, StudentsResponse, SortOption } from "@/lib/types";
import DomainSection from "@/components/DomainSection";
import StatsBar from "@/components/StatsBar";
import RefreshIndicator from "@/components/RefreshIndicator";

export default function StudentsPageClient({
  title,
  department,
  query,
  initialData,
}: {
  title: string;
  department?: Department;
  query: { q?: string; sort?: SortOption };
  initialData: StudentsResponse;
}) {
  const { data, isRefreshing, lastRefresh, error, manualRefresh } = useAutoRefreshData({
    initialData,
    refreshIntervalMs: 5 * 60 * 1000, // 5 minutes
  });

  const processedData = useMemo(() => {
    if (!data || !data.students || !data.counts) {
      return {
        students: [],
        counts: { total: 0, byDepartment: { "M.Sc CS": 0, MCA: 0, "M.Sc DS": 0 } },
        grouped: {},
        domains: [],
        sortBy: "A-Z" as SortOption,
      };
    }

    const { students, counts } = data;
    const filtered = filterByQuery(filterByDepartment(students, department), query.q);
    const sortBy: SortOption = (query.sort as SortOption) ?? "A-Z";
    const sorted = sortStudents(filtered, sortBy);
    const grouped = groupByDomain(sorted);
    const domains = Object.keys(grouped).sort((a, b) => grouped[b].length - grouped[a].length);

    return {
      students: sorted,
      counts,
      grouped,
      domains,
      sortBy,
    };
  }, [data, department, query]);

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:gap-4">
        {/* Header Section - Mobile Responsive */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">{title}</h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Live data • Auto-refreshes every 5 minutes</p>
          </div>
          
          {/* Sort Options - Mobile Responsive */}
          <div className="flex flex-wrap items-center gap-1 text-xs sm:text-sm">
            <label className="text-gray-600 mr-1 sm:mr-2 whitespace-nowrap">Sort:</label>
            <a href={`?${buildQS(query as any, { sort: "A-Z" })}`} 
               className={`px-2 py-1 rounded border text-xs ${processedData.sortBy === "A-Z" ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-50"}`}>
              A–Z
            </a>
            <a href={`?${buildQS(query as any, { sort: "Department" })}`} 
               className={`px-2 py-1 rounded border text-xs ${processedData.sortBy === "Department" ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-50"}`}>
              Dept
            </a>
            <a href={`?${buildQS(query as any, { sort: "Domain count" })}`} 
               className={`px-2 py-1 rounded border text-xs ${processedData.sortBy === "Domain count" ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-50"}`}>
              <span className="hidden sm:inline">Domain count</span>
              <span className="sm:hidden">Count</span>
            </a>
          </div>
        </div>

        {/* Refresh Indicator - Mobile Responsive */}
        <div className="flex justify-start sm:justify-end">
          <RefreshIndicator
            isRefreshing={isRefreshing}
            lastRefresh={lastRefresh}
            error={error}
            onManualRefresh={manualRefresh}
          />
        </div>
      </div>

      <StatsBar total={processedData.counts.total} byDepartment={processedData.counts.byDepartment} />

      {processedData.domains.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-600">
          No students found. Try clearing search or checking the data source.
        </div>
      ) : (
        <div className="space-y-4">
          {processedData.domains.map((d) => (
            <DomainSection key={d} domain={d} students={processedData.grouped[d]} />
          ))}
        </div>
      )}
    </div>
  );
}