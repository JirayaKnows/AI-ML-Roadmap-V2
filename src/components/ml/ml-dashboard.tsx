"use client";

import Link from "next/link";
import { useRef } from "react";
import { allLessons, modules } from "@/data/ml/modules";
import { useMl } from "@/hooks/use-ml";
import { useProgress } from "@/hooks/use-progress";
import { lessonHref, mlStats, mlStore } from "@/lib/ml-store";
import { overallStats } from "@/lib/stats";
import { allTopics } from "@/data/roadmap";
import { Bar } from "@/components/ui/bar";
import { ResumeButton } from "./resume-button";

export function Combined() {
  const aiState = useProgress();
  const mlState = useMl();
  const ai = overallStats(aiState);
  const ml = mlStats(mlState);
  const recent = [
    ...aiState.activity.map((a) => ({ ...a, track: "AI Engineering", title: allTopics.find((t) => t.id === a.id)?.title, href: `/roadmap/step-${allTopics.find((t) => t.id === a.id)?.step}/#${a.id}` })),
    ...mlState.activity.map((a) => {
      const lesson = allLessons.find((l) => l.id === a.id);
      return { ...a, track: "Machine Learning", title: lesson?.title, href: lesson ? lessonHref(lesson) : "/machine-learning/" };
    }),
  ].filter((a) => a.title && a.status === "completed").sort((a, b) => b.at - a.at).slice(0, 6);
  const current = !recent.length ? "Not started yet" : recent[0].track;

  const download = () => {
    const blob = new Blob([JSON.stringify({ aiEngineering: aiState, machineLearning: mlState }, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "learning-progress.json";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <section className="mb-16 border-y border-line py-8">
      <div className="grid gap-8 md:grid-cols-3">
        <div><p className="display text-5xl">{ai.done + ml.done}</p><p className="text-muted">lessons and topics completed</p></div>
        {[["AI Engineering", ai.percent], ["Machine Learning", ml.percent]].map(([name, percent]) => (
          <div key={name}><p className="display text-5xl">{percent}%</p><p className="mb-2 text-muted">{name}</p><Bar percent={Number(percent)} label={`${name} progress`} /></div>
        ))}
      </div>
      <p className="mt-6">Current learning track: {current}</p>
      {recent.length > 0 && (
        <>
          <h2 className="display h3 mt-6">Recently completed</h2>
          <ul className="mt-2">{recent.map((a) => <li key={`${a.id}-${a.at}`} className="py-1">{a.track}: <Link className="link" href={a.href}>{a.title}</Link></li>)}</ul>
        </>
      )}
      <button className="btn mt-6" onClick={download}>Export progress as JSON</button>
    </section>
  );
}

export function MlDashboard() {
  const state = useMl();
  const stat = mlStats(state);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className="mt-20">
      <h2 className="display h2">Machine Learning</h2>
      <p className="mb-4 mt-2 text-muted">{stat.done} of {stat.total} lessons completed, {stat.active} in progress</p>
      <ul className="space-y-4">
        {modules.map((m) => {
          const s = mlStats(state, m.lessons.map((l) => l.id));
          return (
            <li key={m.slug}>
              <Link href={`/machine-learning/${m.slug}/`} className="mb-2 flex justify-between gap-4 text-sm hover:text-accent"><span>{m.number}. {m.title}</span><span className="font-mono text-muted">{s.done}/{s.total}</span></Link>
              <Bar percent={s.percent} label={`Module ${m.number} completion`} />
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <ResumeButton />
        <button className="btn" onClick={() => dialog.current?.showModal()}>Reset ML progress</button>
      </div>
      <dialog ref={dialog} aria-labelledby="ml-reset" className="panel m-auto w-[min(100%-2rem,28rem)] p-6 text-paper backdrop:bg-black/60">
        <h2 id="ml-reset" className="display h3">Reset Machine Learning progress?</h2>
        <p className="mt-2 text-muted">Lesson, exercise and project statuses are removed. Your notes and AI Engineering progress stay.</p>
        <form method="dialog" className="mt-6 flex justify-end gap-3">
          <button className="btn" autoFocus>Keep progress</button>
          <button className="btn btn-primary" onClick={() => mlStore.reset()}>Reset progress</button>
        </form>
      </dialog>
    </section>
  );
}
