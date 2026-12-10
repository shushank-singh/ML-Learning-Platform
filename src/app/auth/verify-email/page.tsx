'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import { SectionTransition, SpringButton } from '@/components/motion';

export default function VerifyEmailPage() {
  return (
    <SectionTransition className="min-h-screen flex items-center justify-center p-4 py-12">
      <div className="max-w-md w-full rounded-3xl bg-surface-base border border-hairline shadow-apple-lg p-6 sm:p-8 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/80 dark:border-indigo-800/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
          <Mail className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
            Account Activation
          </span>
          <h1 className="type-h2 text-foreground">
            Check Your Inbox
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 type-body">
            Please check your email for a confirmation link to activate your ML Mastery Lab membership. Once confirmed, you can log in to access the full curriculum and interactive coding environments.
          </p>
        </div>

        <div className="pt-2 space-y-3">
          <SpringButton className="w-full">
            <Link
              href="/login"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm transition-colors shadow-apple-md"
            >
              <span>Proceed to Login</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </SpringButton>

          <Link
            href="/"
            className="block text-xs text-slate-500 hover:text-indigo-500 transition-colors pt-2"
          >
            ← Back to Platform Overview
          </Link>
        </div>
      </div>
    </SectionTransition>
  );
}

