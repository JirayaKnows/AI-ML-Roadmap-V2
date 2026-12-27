import type { Metadata } from "next";
import { mlResources } from "@/data/ml/extras";
import { PLAYLIST_URL } from "@/data/ml/videos";
import { Library } from "@/components/resources/library";

export const metadata: Metadata = { title: "Resources", description: "Courses, documentation and books recommended by the AI engineering roadmap." };

export default function ResourcesPage() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1">Resource library</h1>
      <p className="lead mb-10 mt-4">Courses, documentation and data sources for both tracks. AI Engineering filters use labels added to the original roadmap.</p>
      <nav aria-label="Resource tracks" className="mb-8 flex gap-3">
        <a className="btn" href="#machine-learning">Machine Learning resources</a>
      </nav>
      <h2 className="display h2 mb-6">AI Engineering</h2>
      <Library />
      <section id="machine-learning" className="mt-20">
        <h2 className="display h2">Machine Learning</h2>
        {[{ category: "Course", items: [["Original YouTube playlist", PLAYLIST_URL]] }, ...mlResources].map((group) => (
          <div key={group.category} className="mt-8">
            <h3 className="display h3">{group.category}</h3>
            <ul className="mt-3 border-t border-line">
              {group.items.map(([name, url]) => (
                <li key={url} className="border-b border-line">
                  <a className="block py-3 hover:text-accent" href={url} target="_blank" rel="noopener noreferrer">{name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
