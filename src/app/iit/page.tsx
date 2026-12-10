'use client';

import React from 'react';
import { IITDashboardHome } from '@/components/iit/IITDashboardHome';

export default function IITPlatformPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      <IITDashboardHome />
    </div>
  );
}
