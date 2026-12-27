"use client";

import Link from "next/link";
import { allTopics } from "@/data/roadmap";
import { useProgress } from "@/hooks/use-progress";
import { useMl } from "@/hooks/use-ml";
import { overallStats } from "@/lib/stats";
import { mlStats } from "@/lib/ml-store";
import { allLessons } from "@/data/ml/modules";
import { Bar } from "@/components/ui/bar";

export function Tracks() {
  const ai = overallStats(useProgress());
  const ml = mlStats(useMl());
  const tracks = [
    { href: "/ai-engineering/", title: "AI Engineering", text: "Go from Python to production AI systems in six steps.", level: "Beginner to Advanced", topics: ["Python", "LLMs", "RAG", "AI Agents", "LLM Applications", "Deployment"], goals: ["Build grounded LLM applications", "Deploy and monitor them"], percent: ai.percent, count: `${ai.done} of ${allTopics.length} topics` },
    { href: "/machine-learning/", title: "Machine Learning", text: "Understand the core algorithms and build models with them.", level: "Beginner to Advanced", topics: ["ML Fundamentals", "Python for ML", "Data Preprocessing", "Regression", "Classification", "Clustering", "Ensemble Learning", "ML Projects"], goals: ["Train and evaluate models honestly", "Finish end-to-end projects"], percent: ml.percent, count: `${ml.done} of ${allLessons.length} lessons` },
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {tracks.map((t) => (
        <section key={t.href} className="panel flex flex-col p-6 transition-transform hover:-translate-y-1 sm:p-8">
          <h2 className="display h2">{t.title}</h2>
          <p className="mt-3">{t.text}</p>
          <p className="mt-2 text-sm text-muted">{t.level}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm">{t.topics.map((x) => <li key={x} className="rounded border border-line px-2.5 py-1">{x}</li>)}</ul>
          <ul className="mt-5 list-disc pl-5 text-muted marker:text-accent">{t.goals.map((g) => <li key={g}>{g}</li>)}</ul>
          <div className="mt-auto pt-6">
            <p className="mb-2 flex justify-between text-sm text-muted"><span>{t.count}</span><span>{t.percent}%</span></p>
            <Bar percent={t.percent} label={`${t.title} progress`} />
            <Link href={t.href} className="btn btn-primary mt-5">Explore {t.title}</Link>
          </div>
        </section>
      ))}
    </div>
  );
}
