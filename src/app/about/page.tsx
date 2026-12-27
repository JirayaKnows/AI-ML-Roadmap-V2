import type { Metadata } from "next";

export const metadata: Metadata = { title: "About", description: "About this learning hub and its creator." };

export default function AboutPage() {
  return (
    <div className="wrap max-w-3xl py-14">
      <h1 className="display h1">About</h1>
      <p className="mt-6">A free learning hub with two independent tracks: AI Engineering and Machine Learning. Progress and notes stay in your browser; there is no account.</p>
      <h2 className="display h2 mt-10">Creator</h2>
      <p className="mt-3">Built by Souvik Sen, a researcher working on deep learning, medical imaging and computer vision.</p>
      <p className="mt-3"><a className="link" href="https://github.com/SouvikResearcher/RoadMap" target="_blank" rel="noopener noreferrer">Source code on GitHub</a></p>
      <h2 className="display h2 mt-10">Credits</h2>
      <p className="mt-3">The AI Engineering content follows the roadmap document credited in the footer. Machine Learning videos belong to Sheryians AI School and play through YouTube. Module descriptions, tasks and projects were written for this site.</p>
    </div>
  );
}
