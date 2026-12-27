"use client";

import Link from "next/link";
import { useState } from "react";
import { exercises, mlProjects } from "@/data/ml/extras";
import { useMl } from "@/hooks/use-ml";
import { useTarget } from "@/hooks/use-target";
import { mlStore } from "@/lib/ml-store";
import { StatusSelect } from "./status";

export function Lab() {
  const state = useMl();
  useTarget(() => {});
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {exercises.map((e) => (
        <li key={e.id} id={e.id} tabIndex={-1} className="panel p-6">
          <p className="text-sm text-muted">{e.difficulty}, <Link className="link" href={`/machine-learning/module-${e.module}/`}>Module {e.module}</Link></p>
          <h2 className="display h3 mt-2">{e.title}</h2>
          <p className="mt-2">{e.problem}</p>
          <p className="mt-3 text-sm text-muted">Skills: {e.skills.join(", ")}</p>
          <p className="text-sm text-muted">Expected output: {e.output}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <StatusSelect name={e.id} value={state.items[e.id] ?? "not-started"} onChange={(s) => mlStore.setItem(e.id, s)} />
            <a className="link text-sm" href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">Open Google Colab</a>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Portfolio() {
  const state = useMl();
  const [level, setLevel] = useState("All");
  useTarget(() => setLevel("All"));
  return (
    <>
      <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
        {["All", "Beginner", "Intermediate", "Advanced"].map((name) => (
          <button key={name} className={`btn ${level === name ? "btn-primary" : ""}`} aria-pressed={level === name} onClick={() => setLevel(name)}>{name}</button>
        ))}
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {mlProjects.filter((p) => level === "All" || p.difficulty === level).map((p) => (
          <li key={p.id} id={p.id} tabIndex={-1} className="panel p-6">
            <p className="text-sm text-muted">Suggested project, {p.difficulty}</p>
            <h2 className="display h3 mt-2">{p.name}</h2>
            <p className="mt-2">{p.problem}</p>
            <p className="mt-3 text-sm text-muted">Algorithms: {p.algorithms.join(", ")}</p>
            <p className="text-sm text-muted">Skills: {p.skills.join(", ")}</p>
            <p className="text-sm text-muted">Expected outcome: {p.outcome}</p>
            <p className="text-sm text-muted">Dataset: {p.dataset ? <a className="link" href={p.dataset.url} target="_blank" rel="noopener noreferrer">{p.dataset.label}</a> : "no verified link yet"}</p>
            <div className="mt-4"><StatusSelect name={p.id} labels={["Planned", "Building", "Done"]} value={state.items[p.id] ?? "not-started"} onChange={(s) => mlStore.setItem(p.id, s)} /></div>
          </li>
        ))}
      </ul>
    </>
  );
}
