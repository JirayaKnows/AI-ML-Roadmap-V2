"use client";

import { Bar } from "@/components/ui/bar";
import { useMl } from "@/hooks/use-ml";
import { mlStats } from "@/lib/ml-store";

export function Tracks() {
  const stat = mlStats(useMl());
  return (
    <div className="mt-8 max-w-md">
      <p className="mb-2 text-sm text-muted">Overall progress: {stat.done} of {stat.total} lessons, {stat.percent}%</p>
      <Bar percent={stat.percent} label="Machine Learning progress" />
    </div>
  );
}
