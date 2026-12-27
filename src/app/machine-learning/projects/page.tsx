import type { Metadata } from "next";
import { Portfolio } from "@/components/ml/cards";

export const metadata: Metadata = { title: "ML project portfolio", description: "Ideas to build. They are suggestions; none is shipped with this site." };

export default function Page() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1">ML project portfolio</h1>
      <p className="lead mb-10 mt-4">Ideas to build. They are suggestions; none is shipped with this site.</p>
      <Portfolio />
    </div>
  );
}
