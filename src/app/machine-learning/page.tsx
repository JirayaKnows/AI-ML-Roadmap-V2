import type { Metadata } from "next";
import Link from "next/link";
import { Curriculum } from "@/components/ml/curriculum";
import { ResumeButton } from "@/components/ml/resume-button";
import { Tracks } from "./progress";
import { allLessons, modules } from "@/data/ml/modules";
import { PLAYLIST_URL, PLAYLIST_VIDEO_COUNT, playlistEmbedUrl } from "@/data/ml/videos";

export const metadata: Metadata = { title: "Machine Learning Roadmap", description: "Ten modules from ML fundamentals to end-to-end projects, with video lessons, practice and progress tracking." };

export default function MachineLearningPage() {
  const facts = [["Level", "Beginner to Advanced"], ["Format", "Video and coding"], ["Curriculum", `${modules.length} modules, ${allLessons.length} lessons`], ["Playlist", `${PLAYLIST_VIDEO_COUNT} videos`]];
  return (
    <div className="wrap py-14">
      <div className="rise">
        <h1 className="display h1">Machine Learning Roadmap</h1>
        <p className="lead mt-4">From understanding algorithms to building intelligent models. No earlier ML knowledge is needed; basic Python helps.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ResumeButton />
          <a className="btn" href={PLAYLIST_URL} target="_blank" rel="noopener noreferrer">Watch Full Playlist</a>
          <Link className="btn" href="/machine-learning/lab/">Coding lab</Link>
          <Link className="btn" href="/machine-learning/projects/">Projects</Link>
        </div>
        <Tracks />
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
        {facts.map(([label, value]) => <div key={label} className="bg-ink p-4"><dt className="text-sm text-muted">{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <section className="mt-16">
        <h2 className="display h2 mb-6">Curriculum</h2>
        <Curriculum />
      </section>
      <section className="mt-16">
        <h2 className="display h2">The course playlist</h2>
        <p className="lead mt-3">By Sheryians AI School. Use the list button in the player to see all its videos.</p>
        <div className="panel mt-6 aspect-video max-w-3xl overflow-hidden">
          <iframe className="size-full" src={playlistEmbedUrl} title="Machine learning course playlist" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      </section>
    </div>
  );
}
