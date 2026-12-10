'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { MedVerseDashboardHome } from '@/components/medverse/MedVerseDashboardHome';

const PlatformFooter = dynamic(
  () => import('@/components/dashboard/PlatformFooter').then((m) => m.PlatformFooter),
  { ssr: true }
);

export default function DoctorPlatformPage() {
  return (
    <div
      data-wing="medverse"
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <MedVerseDashboardHome />
      </div>
      <PlatformFooter />
    </div>
  );
}
