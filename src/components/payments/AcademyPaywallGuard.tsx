'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Check,
  Sparkles,
  ShieldCheck,
  ArrowLeft,
  AlertTriangle,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface AcademyPlanOption {
  productId: string;
  title: string;
  price: string;
  duration: string;
  badge?: string;
  description: string;
  features: string[];
}

const ACADEMY_CONFIG: Record<
  'doctor' | 'iit',
  {
    name: string;
    subtitle: string;
    dashboardHref: string;
    accentText: string;
    accentBorder: string;
    accentBg: string;
    buttonBg: string;
    plans: AcademyPlanOption[];
  }
> = {
  doctor: {
    name: 'MedVerse 3D · Doctor (MBBS) Academy',
    subtitle:
      'Unlock full access to the 3D Anatomy Atlas, Animation Studio, MBBS Curriculum, Medical AI Tutor, Clinical Cases, and Quizzes.',
    dashboardHref: '/doctor',
    accentText: 'text-teal-600 dark:text-teal-400',
    accentBorder: 'border-teal-500/50',
    accentBg: 'bg-teal-50 dark:bg-teal-950/50',
    buttonBg: 'bg-teal-600 hover:bg-teal-500 shadow-teal-600/25',
    plans: [
      {
        productId: 'doctor_monthly',
        title: '1 Month Pass',
        price: '₹79',
        duration: '30 days access',
        description: 'Flexible monthly access to all MedVerse 3D & MBBS features.',
        features: [
          'Interactive 3D Anatomy Atlas (GLB Models)',
          'Physiology & Pathology Animation Studio',
          'Complete MBBS Curriculum & Topics',
          'Medical AI Tutor & Clinical Cases',
        ],
      },
      {
        productId: 'doctor_yearly',
        title: '1 Year Pass',
        price: '₹399',
        duration: '365 days access',
        badge: 'Best Value · Save 58%',
        description: 'Full-year unrestricted access for serious MBBS & NEET-PG prep.',
        features: [
          'Everything in 1 Month Pass for 365 days',
          'All Quizzes, Flashcards & Clinical Simulations',
          'Priority Medical AI Tutor Doubt Solving',
          'One-time Razorpay payment, no auto-renewal',
        ],
      },
    ],
  },
  iit: {
    name: 'JEE MASTER · IIT JEE & PYQ Portal',
    subtitle:
      'Unlock full access to JEE Hub, Mock Tests, Notes Library, Mind Maps, Daily Practice (DPP), PYQ Portal (Main & Advanced), and IIT AI Tutor.',
    dashboardHref: '/iit',
    accentText: 'text-[#4F8CFF]',
    accentBorder: 'border-[#4F8CFF]/50',
    accentBg: 'bg-[#4F8CFF]/10',
    buttonBg: 'bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] hover:opacity-95 shadow-[#4F8CFF]/25',
    plans: [
      {
        productId: 'iit_monthly',
        title: '1 Month Pass',
        price: '₹29',
        duration: '30 days access',
        description: 'Affordable monthly access to all IIT JEE & PYQ tools.',
        features: [
          'Complete JEE Main & Advanced Syllabus Hub',
          'Full PYQ Portal & Wrong Questions Tracker',
          'Daily Practice Problems (DPP) & Mind Maps',
          'Mock Tests, Formula Sheets & IIT AI Tutor',
        ],
      },
      {
        productId: 'iit_quarterly',
        title: '3 Months Pass',
        price: '₹79',
        duration: '90 days access',
        badge: 'Popular · Save ₹8',
        description: '90-day sprint pass for intensive JEE Main & Advanced preparation.',
        features: [
          'Everything in 1 Month Pass for 90 days',
          'Full Books, Coaching Material & Analytics',
          'Unlimited Mock Tests & PYQ Practice',
          'One-time Razorpay payment, no auto-renewal',
        ],
      },
    ],
  },
};

interface AcademyPaywallGuardProps {
  academy: 'doctor' | 'iit';
  children: React.ReactNode;
}

export const AcademyPaywallGuard: React.FC<AcademyPaywallGuardProps> = ({
  academy,
  children,
}) => {
  const { user, isOwner, isAdmin, canAccessTrack, refreshEntitlements } = useAuth();
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');

  // Admin / Owner or active paid pass gets full access
  if (isOwner || isAdmin || canAccessTrack(academy)) {
    return <>{children}</>;
  }

  const config = ACADEMY_CONFIG[academy];

  const loadRazorpayScript = (): Promise<boolean> =>
    new Promise((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleCheckout = async (plan: AcademyPlanOption) => {
    if (!user) {
      window.location.href = `/login?redirectTo=${encodeURIComponent(window.location.pathname)}`;
      return;
    }

    setActiveProductId(plan.productId);
    setStatus('processing');
    setMessage('Creating secure Razorpay order...');

    try {
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackId: academy,
          productId: plan.productId,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Could not initiate Razorpay order.');
        setActiveProductId(null);
        return;
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !(window as any).Razorpay) {
        setStatus('error');
        setMessage('Failed to load Razorpay Checkout. Please check your connection.');
        setActiveProductId(null);
        return;
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency || 'INR',
        name: 'AzurLearn Academy',
        description: `${config.name} — ${plan.title}`,
        order_id: data.orderId,
        prefill: {
          email: user.email || undefined,
        },
        theme: {
          color: academy === 'doctor' ? '#0d9488' : '#4F8CFF',
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          setMessage('Verifying payment signature...');
          try {
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                trackId: academy,
                productId: plan.productId,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.success) {
              setStatus('error');
              setMessage(verifyData.error || 'Payment verification failed.');
              setActiveProductId(null);
              return;
            }

            setStatus('success');
            setMessage('Payment verified! Unlocking your academy access...');
            await refreshEntitlements();
            setActiveProductId(null);
          } catch (err: any) {
            setStatus('error');
            setMessage(err.message || 'Verification failed.');
            setActiveProductId(null);
          }
        },
        modal: {
          ondismiss: () => {
            setStatus('idle');
            setMessage('');
            setActiveProductId(null);
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', (resp: any) => {
        setStatus('error');
        setMessage(resp?.error?.description || 'Payment failed. Please try again.');
        setActiveProductId(null);
      });
      rzp.open();
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Unexpected error initiating checkout.');
      setActiveProductId(null);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-10 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${config.accentBg} border ${config.accentBorder} text-xs font-semibold ${config.accentText}`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Premium Academy Access Required</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {config.name}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {config.subtitle}
          </p>
        </div>

        {message && (
          <div
            className={`p-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 border ${
              status === 'error'
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                : status === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                : 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
            }`}
          >
            {status === 'error' ? (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            ) : status === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
            )}
            <span>{message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.plans.map((plan) => {
            const isBusy = activeProductId === plan.productId;
            return (
              <div
                key={plan.productId}
                className={`relative rounded-2xl border p-6 flex flex-col justify-between space-y-6 transition-all ${
                  plan.badge
                    ? `${config.accentBorder} bg-slate-50/70 dark:bg-slate-950/60 shadow-lg`
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/30'
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 right-4 inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-bold ${config.accentBg} border ${config.accentBorder} ${config.accentText}`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {plan.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {plan.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      / {plan.duration}
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${config.accentText}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={status === 'processing'}
                  onClick={() => handleCheckout(plan)}
                  className={`w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm shadow-lg transition-all disabled:opacity-50 ${config.buttonBg}`}
                >
                  {isBusy ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pay {plan.price} with Razorpay</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <Link
            href={config.dashboardHref}
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Secured by Razorpay · UPI, Cards &amp; Netbanking</span>
          </span>
        </div>
      </div>
    </div>
  );
};
