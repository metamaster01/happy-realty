import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ACTIVE_PROPERTIES,
  getPropertyBySlug,
} from "@/lib/properties-data";
import PropertyDetailClient from "@/components/PropertyDetailClient";
import Navbar from "@/components/navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  // Only active listings get a detail page — sold-out inventory has no page.
  return ACTIVE_PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.name} | ${property.location}`,
    description: property.description[0] ?? property.tagline,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  // Sold-out properties and unknown slugs both 404 — there is no detail
  // page for sold inventory per the brief.
  if (!property || property.status === "sold") {
    notFound();
  }

  const related = ACTIVE_PROPERTIES.filter((p) => p.slug !== property.slug).slice(0, 2);

  return (
    <div className=" min-h-screen  bg-white">
        <Navbar />
        <PropertyDetailClient property={property} related={related} />
        <ContactSection />
        <Footer />
    </div>
  )
  
}