import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiquidEmeraldBackdrop } from "@/components/animations/LiquidEmeraldBackdrop";
import { getServiceBySlug, SERVICES_DATA } from "@/data/services";
import { ServiceDetailHero } from "@/sections/services/ServiceDetailHero";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found — CloverScale",
    };
  }

  return {
    title: `${service.title} — CloverScale`,
    description: service.description,
    alternates: {
      canonical: `https://cloverscale.in/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="relative min-h-[82vh] overflow-hidden bg-[#050706]">
      <LiquidEmeraldBackdrop />
      <ServiceDetailHero service={service} />
    </div>
  );
}
