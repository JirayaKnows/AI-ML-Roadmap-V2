"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ChevronDown, NotebookPen, PlayCircle } from "lucide-react";
import { modules, type Difficulty } from "@/data/ml/modules";
import { useMl } from "@/hooks/use-ml";
import { lessonHref, mlStats, mlStore } from "@/lib/ml-store";
import { Bar } from "@/components/ui/bar";
import { CompleteBox } from "@/components/learning/status-control";

const levels = ["All", "Beginner", "Intermediate", "Advanced"] as const;

export function Curriculum() {
  const state = useMl();
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"All" | Difficulty>("All");
  const [open, setOpen] = useState<number[]>([1]);
  const needle = query.trim().toLowerCase();

  const shown = modules
    .filter((m) => level === "All" || m.difficulty === level)
    .map((m) => ({ module: m, lessons: m.title.toLowerCase().includes(needle) ? m.lessons : m.lessons.filter((l) => `${l.title} ${l.description}`.toLowerCase().includes(needle)) }))
    .filter((entry) => entry.lessons.length);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-wrap items-center gap-3">
        <input type="search" className="field !w-full sm:!w-80" placeholder="Search lessons or algorithms" aria-label="Search lessons" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div role="group" aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {levels.map((name) => (
            <button key={name} className={`btn ${level === name ? "btn-primary" : ""}`} aria-pressed={level === name} onClick={() => setLevel(name)}>{name}</button>
          ))}
        </div>
      </div>
      {!shown.length && <p className="panel mt-6 p-8 text-center text-muted">No lessons match. Clear the search or choose All.</p>}
      <ol className="mt-6 space-y-3">
        {shown.map(({ module: m, lessons }) => {
          const stat = mlStats(state, m.lessons.map((l) => l.id));
          const expanded = needle !== "" || open.includes(m.number);
          return (
            <li key={m.slug} className="panel overflow-hidden">
              <h3>
                <button className="flex w-full items-center gap-4 p-5 text-left" aria-expanded={expanded} onClick={() => setOpen((list) => (list.includes(m.number) ? list.filter((n) => n !== m.number) : [...list, m.number]))}>
                  <span className="display w-9 shrink-0 text-3xl text-accent">{m.number}</span>
                  <span className="min-w-0 flex-1">
                    <span className="display h3 block">{m.title}</span>
                    <span className="text-sm text-muted">{m.difficulty}, about {m.hours} hours (estimate), {stat.done}/{stat.total} completed</span>
                  </span>
                  <ChevronDown size={18} className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <div className="px-5"><Bar percent={stat.percent} label={`Module ${m.number} completion`} /></div>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="p-5">
                      <p className="text-muted">{m.description}</p>
                      <ul className="mt-4 border-t border-line">
                        {lessons.map((l) => {
                          const done = state.lessons[l.id] === "completed";
                          return (
                            <li key={l.id} className="flex items-center gap-1 border-b border-line">
                              <CompleteBox checked={done} label={`Mark ${l.title} completed`} onChange={() => mlStore.setLesson(l.id, done ? "not-started" : "completed")} />
                              <Link href={lessonHref(l)} className="flex min-w-0 flex-1 items-center justify-between gap-3 py-3 hover:text-accent">
                                <span>
                                  {l.title}
                                  <span className="block text-xs text-muted">{l.video ? "Video lesson" : "Supplementary, no mapped video"}{state.lessons[l.id] === "in-progress" && ", in progress"}</span>
                                </span>
                                <span className="flex shrink-0 gap-2 text-muted">
                                  {state.notes[l.id] && <NotebookPen size={16} aria-label="Has notes" />}
                                  {l.video && <PlayCircle size={16} aria-hidden />}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <Link href={`/machine-learning/${m.slug}/`} className="btn mt-4">Open module</Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </MotionConfig>
  );
}
