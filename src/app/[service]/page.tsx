import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { SERVICES, getService } from "@/lib/services";

// Pre-render every vertical at build time.
export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

// Only these slugs are valid; anything else 404s.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const s = getService(service);
  if (!s) return {};
  return {
    title: s.brand,
    description: s.heroLead,
    openGraph: {
      title: `${s.brand} — Karv Solutions`,
      description: s.heroLead,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const s = getService(service);
  if (!s) notFound();
  return <ServicePage service={s} />;
}
