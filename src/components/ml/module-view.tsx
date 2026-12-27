"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Play, Trash2 } from "lucide-react";
import { allLessons, modules, type Lesson } from "@/data/ml/modules";
import { exercises } from "@/data/ml/extras";
import { embedUrl, videos, watchUrl } from "@/data/ml/videos";
import { useMl } from "@/hooks/use-ml";
import { useTarget } from "@/hooks/use-target";
import { lessonHref, mlStats, mlStore } from "@/lib/ml-store";
import { Bar } from "@/components/ui/bar";
import { StatusSelect } from "./status";

function Player({ lesson }: { lesson: Lesson }) {
  const [playing, setPlaying] = useState(false);
  if (!lesson.video) return <p className="panel p-5 text-muted">No video is mapped to this lesson. It is a supplementary topic; use the resources page to study it.</p>;
  const video = videos[lesson.video];
  return (
    <figure>
      <div className="panel aspect-video overflow-hidden">
        {playing ? (
          <iframe className="size-full" src={`${embedUrl(lesson.video, lesson.start)}&autoplay=1`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button className="grid size-full place-items-center" onClick={() => { setPlaying(true); mlStore.visit(lesson.id); }}>
            <span className="btn btn-primary"><Play size={16} /> Watch Video</span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2 text-sm text-muted">
        <span>{video.title}{!video.inSeries && " (not confirmed as part of the playlist)"}</span>
        <a className="link inline-flex items-center gap-1" href={watchUrl(lesson.video, lesson.start)} target="_blank" rel="noopener noreferrer">Watch on YouTube <ExternalLink size={13} /></a>
      </figcaption>
    </figure>
  );
}

function Notes({ id }: { id: string }) {
  const saved = useMl().notes[id] ?? "";
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={`note-${id}`} className="display h3">Your notes</label>
        {saved && (
          <button className="btn !min-h-9 text-sm" onClick={() => window.confirm("Delete this note?") && mlStore.setNote(id, "")}>
            <Trash2 size={14} /> Delete note
          </button>
        )}
      </div>
      <textarea id={`note-${id}`} className="field mt-3 min-h-36 py-3" value={saved} onChange={(e) => mlStore.setNote(id, e.target.value)} placeholder="Write what you want to remember" />
      <p className="mt-1 text-sm text-muted" aria-live="polite">{saved ? "Saved in this browser." : "Notes save as you type."}</p>
    </div>
  );
}

export function ModuleView({ number }: { number: number }) {
  const module = modules[number - 1];
  const state = useMl();
  const [selected, setSelected] = useState(module.lessons[0].id);
  const lesson = module.lessons.find((l) => l.id === selected) ?? module.lessons[0];
  const index = allLessons.findIndex((l) => l.id === lesson.id);
  const previous = allLessons[index - 1];
  const next = allLessons[index + 1];
  const stat = mlStats(state, module.lessons.map((l) => l.id));
  const practice = exercises.filter((e) => e.module === number);

  useTarget((id) => {
    if (module.lessons.some((l) => l.id === id)) {
      setSelected(id);
      mlStore.visit(id);
    }
  });

  const choose = (id: string) => {
    setSelected(id);
    mlStore.visit(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const step = (target: Lesson, label: string) =>
    target.module === number ? (
      <button className="btn" onClick={() => choose(target.id)}>{label}: {target.title}</button>
    ) : (
      <Link className="btn" href={lessonHref(target)}>{label}: {target.title}</Link>
    );

  return (
    <div className="wrap py-10">
      <Link href="/machine-learning/" className="link text-sm">All ten modules</Link>
      <p className="mt-6 text-muted">Module {number} of 10, {module.difficulty}, about {module.hours} hours (estimate)</p>
      <h1 className="display h1 mt-2">{module.title}</h1>
      <p className="lead mt-4">{module.description}</p>
      <ul className="mt-4 list-disc pl-5 marker:text-accent">{module.objectives.map((o) => <li key={o}>{o}</li>)}</ul>

      <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_1fr]">
        <aside>
          <p className="mb-2 text-sm text-muted">{stat.done} of {stat.total} completed</p>
          <Bar percent={stat.percent} label="Module completion" />
          <ol className="mt-4 border-t border-line lg:sticky lg:top-24">
            {module.lessons.map((l) => (
              <li key={l.id} className="border-b border-line">
                <button onClick={() => choose(l.id)} aria-current={l.id === lesson.id ? "true" : undefined} className={`w-full border-l-2 px-3 py-2.5 text-left text-sm ${l.id === lesson.id ? "border-accent bg-surface" : "border-transparent text-muted hover:text-paper"}`}>
                  {l.title}
                  {state.lessons[l.id] === "completed" && <span className="ml-2 text-done">Done</span>}
                  {state.notes[l.id] && <span className="ml-2 text-xs">(notes)</span>}
                </button>
              </li>
            ))}
          </ol>
        </aside>

        <article key={lesson.id} id={lesson.id} tabIndex={-1} className="page-enter min-w-0 space-y-8">
          <div>
            <h2 className="display h2">{lesson.title}</h2>
            <p className="mt-3">{lesson.description}</p>
          </div>
          <Player lesson={lesson} />
          <StatusSelect name={`lesson-${lesson.id}`} value={state.lessons[lesson.id] ?? "not-started"} onChange={(s) => mlStore.setLesson(lesson.id, s)} />
          <div className="note"><h3 className="text-sm text-muted">Practice task</h3><p>{lesson.task}</p></div>
          <Notes id={lesson.id} />
          <nav aria-label="Lessons" className="flex flex-wrap justify-between gap-3 border-t border-line pt-6">
            {previous ? step(previous, "Previous") : <span />}
            {next && step(next, "Next")}
          </nav>
          {practice.length > 0 && (
            <p className="text-sm text-muted">Coding lab for this module: {practice.map((e, i) => <span key={e.id}>{i > 0 && ", "}<Link className="link" href={`/machine-learning/lab/#${e.id}`}>{e.title}</Link></span>)}</p>
          )}
        </article>
      </div>
    </div>
  );
}
