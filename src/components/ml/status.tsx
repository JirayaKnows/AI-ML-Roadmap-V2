"use client";

import type { Status } from "@/types";

const options: [Status, string][] = [["not-started", "Not started"], ["in-progress", "In progress"], ["completed", "Completed"]];

export function StatusSelect({ name, value, onChange, labels = options.map((o) => o[1]) }: { name: string; value: Status; onChange: (s: Status) => void; labels?: string[] }) {
  return (
    <fieldset className="inline-flex flex-wrap overflow-hidden rounded border border-line">
      <legend className="sr-only">Status</legend>
      {options.map(([option], i) => (
        <label key={option} className={`cursor-pointer px-3 py-2 text-sm has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-accent ${value === option ? "bg-paper text-ink" : "text-muted hover:text-paper"}`}>
          <input type="radio" className="sr-only" name={name} checked={value === option} onChange={() => onChange(option)} />
          {labels[i]}
        </label>
      ))}
    </fieldset>
  );
}
