import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA, getServiceBySlug } from "@/data/site-content";
import { SITE_OG_IMAGE, SITE_URL } from "@/lib/site";
import { ServiceDetailTemplate } from "@/components/templates/ServiceDetailTemplate";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_DATA.map((srv) => ({
    slug: srv.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | ZNX Labs" };
  }

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.seoTitle,
      description: service.metaDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      siteName: "ZNX Labs",
      images: [SITE_OG_IMAGE],
    },
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

async function ServiceDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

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
