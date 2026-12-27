import type { Metadata } from "next";
import { Lab } from "@/components/ml/cards";

export const metadata: Metadata = { title: "Coding lab", description: "Code these yourself in Jupyter or Google Colab, then record your status." };

export default function Page() {
  return (
    <div className="wrap py-14">
      <h1 className="display h1">Coding lab</h1>
      <p className="lead mb-10 mt-4">Code these yourself in Jupyter or Google Colab, then record your status.</p>
      <Lab />
    </div>
  );
}
