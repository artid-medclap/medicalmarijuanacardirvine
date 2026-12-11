import { Suspense } from "react";
import type { Metadata } from "next";
import { DoctorProfileSkeleton } from "@/components/doctors/DoctorProfileSkeleton";
import { DoctorSlugContent } from "@/components/doctors/DoctorSlugContent";
import { doctors, getDoctorBySlug } from "@/data/doctors";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) {
    return { title: "Doctor not found" };
  }

  return {
    title: `${doctor.name}, ${doctor.credentials} | Medical Marijuana Card Irvine`,
    description: doctor.summary,
    alternates: {
      canonical: `/doctors/${doctor.slug}`,
    },
    openGraph: {
      title: `${doctor.name}, ${doctor.credentials}`,
      description: doctor.summary,
      url: `${SITE.url}/doctors/${doctor.slug}`,
      type: "profile",
      images: [
        {
          url: doctor.image,
          alt: doctor.imageAlt,
        },
      ],
    },
  };
}

export default function DoctorSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DoctorProfileSkeleton />}>
      <DoctorSlugContent params={params} />
    </Suspense>
  );
}