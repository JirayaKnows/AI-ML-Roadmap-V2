import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleView } from "@/components/ml/module-view";
import { modules } from "@/data/ml/modules";

type Props = { params: Promise<{ module: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => modules.map((m) => ({ module: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module: slug } = await params;
  const found = modules.find((m) => m.slug === slug);
  return found ? { title: `Module ${found.number}: ${found.title}`, description: found.description } : {};
}

export default async function ModulePage({ params }: Props) {
  const { module: slug } = await params;
  const found = modules.find((m) => m.slug === slug);
  if (!found) notFound();
  return <ModuleView key={found.number} number={found.number} />;
}
