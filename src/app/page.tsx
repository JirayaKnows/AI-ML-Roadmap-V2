import { Tracks } from "@/components/ml/tracks";

export default function Home() {
  return (
    <div className="wrap py-16">
      <div className="rise mb-12">
        <h1 className="display h1">Choose Your Learning Path.</h1>
        <p className="lead mt-5">Structured learning paths to help you understand, build, and master modern AI and Machine Learning technologies.</p>
      </div>
      <Tracks />
    </div>
  );
}
