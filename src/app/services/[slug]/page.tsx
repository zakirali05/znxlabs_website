import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { D2C_SERVICES_DATA, getD2CServiceBySlug } from "@/data/site-content";
import { SITE_URL } from "@/lib/site";
import { ServiceDetailTemplate } from "@/components/templates/ServiceDetailTemplate";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return D2C_SERVICES_DATA.map((srv) => ({
    slug: srv.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getD2CServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | ZNX Labs" };
  }

  return {
    title: `${service.title} | ZNX Labs`,
    description: service.heroDescription,
    openGraph: {
      title: `${service.title} — ZNX Labs`,
      description: service.heroDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      siteName: "ZNX Labs",
    },
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

async function ServiceDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const service = getD2CServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <ServiceDetailTemplate
      service={service}
      categoryLabel="Services"
      categoryHref="/services"
    />
  );
}

export default function ServiceDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#090708]" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
