"use client";

import Link from "next/link";
import { useMl } from "@/hooks/use-ml";
import { lessonHref, resumeLesson } from "@/lib/ml-store";

export function ResumeButton({ className = "btn btn-primary" }: { className?: string }) {
  const state = useMl();
  const lesson = resumeLesson(state);
  return (
    <Link href={lesson ? lessonHref(lesson) : "/dashboard/"} className={className}>
      {!lesson ? "Review your progress" : state.last ? "Resume learning" : "Start Learning"}
    </Link>
  );
}
