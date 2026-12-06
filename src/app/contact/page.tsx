import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ContactContent } from "@/components/pages/ContactContent";
import { SkeletonShimmer } from "@/components/ui/SkeletonShimmer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact VYOM TECHNOLOGIEZ in Coimbatore, Tamil Nadu, India for website development, web & mobile apps, AI solutions, custom software, and 3D innovation.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <SkeletonShimmer className="h-96 w-full rounded-3xl" />
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
