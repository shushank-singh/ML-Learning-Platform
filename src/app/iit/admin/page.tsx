'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SlidersHorizontal, Save, Plus, ArrowUp, ArrowDown, Trash2 } from 'lucide-react';
import {
  getJEEAnnouncement,
  getJEEDPPSets,
  getJEEPinnedResources,
  saveJEEAnnouncement,
  saveJEEDPPSets,
  saveJEEPinnedResources,
} from '@/lib/iit/jeemasterStore';
import { JEEAnnouncement, JEEDPPSet, JEEPinnedResource } from '@/types/jeemaster';

export default function IITAdminCMSPage() {
  const [announcement, setAnnouncement] = useState<JEEAnnouncement | null>(null);
  const [pinned, setPinned] = useState<JEEPinnedResource[]>([]);
  const [dpps, setDpps] = useState<JEEDPPSet[]>([]);
  const [savedNotice, setSavedNotice] = useState('');

  // Quick Add DPP state
  const [newDppTitle, setNewDppTitle] = useState('');
  const [newDppSubject, setNewDppSubject] = useState<'physics' | 'chemistry' | 'mathematics'>('physics');

  useEffect(() => {
    setAnnouncement(getJEEAnnouncement());
    setPinned(getJEEPinnedResources());
    setDpps(getJEEDPPSets());
  }, []);

  const flash = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2000);
  };

  const movePinned = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= pinned.length) return;
    const copy = [...pinned];
    const tmp = copy[idx];
    copy[idx] = copy[target];
    copy[target] = tmp;
    const reordered = copy.map((item, i) => ({ ...item, displayOrder: i + 1 }));
    setPinned(reordered);
    saveJEEPinnedResources(reordered);
    flash('Pinned order updated.');
  };

  const togglePin = (id: string) => {
    const next = pinned.map((p) => (p.id === id ? { ...p, isPinned: !p.isPinned } : p));
    setPinned(next);
    saveJEEPinnedResources(next);
  };

  const addDpp = () => {
    if (!newDppTitle.trim()) return;
    const next: JEEDPPSet[] = [
      {
        id: `dpp-admin-${Date.now()}`,
        title: newDppTitle.trim(),
        publicationLabel: `Scheduled ${new Date().toISOString().slice(0, 10)}`,
        subject: newDppSubject,
        difficulty: 'Moderate',
        estimatedMinutes: 20,
        questionIds:
          newDppSubject === 'physics'
            ? ['pq-1', 'pq-4', 'pq-8']
            : newDppSubject === 'chemistry'
            ? ['cq-1', 'cq-3', 'cq-8']
            : ['mq-1', 'mq-7', 'mq-12'],
        isSampleDemo: false,
        scheduledDate: new Date().toISOString().slice(0, 10),
      },
      ...dpps,
    ];
    setDpps(next);
    saveJEEDPPSets(next);
    setNewDppTitle('');
    flash('New DPP set scheduled.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A66BFF]/15 text-[#A66BFF] text-xs font-bold">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>JEE MASTER CMS &amp; Resource Manager</span>
          </div>
          <h1 className="text-2xl font-extrabold">Homepage, Announcements, Pinned Cards &amp; DPP Admin</h1>
        </div>
        <Link href="/pyq/admin" className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold">
          Open PYQ Batch Importer →
        </Link>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          {savedNotice}
        </div>
      )}

      {/* 1. Edit Announcement Bar */}
      {announcement && (
        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-4">
          <h2 className="text-base font-extrabold">Top Announcement Bar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <input
              type="text"
              value={announcement.message}
              onChange={(e) => setAnnouncement({ ...announcement, message: e.target.value })}
              placeholder="Announcement text..."
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10"
            />
            <input
              type="text"
              value={announcement.linkLabel || ''}
              onChange={(e) => setAnnouncement({ ...announcement, linkLabel: e.target.value })}
              placeholder="Link label..."
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10"
            />
            <input
              type="text"
              value={announcement.linkUrl || ''}
              onChange={(e) => setAnnouncement({ ...announcement, linkUrl: e.target.value })}
              placeholder="Link URL (internal or https://...)"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={announcement.isActive}
                onChange={(e) => setAnnouncement({ ...announcement, isActive: e.target.checked })}
              />
              <span>Show announcement bar globally</span>
            </label>
            <button
              type="button"
              onClick={() => {
                saveJEEAnnouncement(announcement);
                flash('Announcement saved.');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-bold"
            >
              <Save className="w-3.5 h-3.5" /> Save Announcement
            </button>
          </div>
        </section>
      )}

      {/* 2. Pin / Unpin / Reorder Featured Resources */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-4">
        <h2 className="text-base font-extrabold">Pinned Resources Order &amp; Visibility</h2>
        <div className="space-y-2 text-xs">
          {pinned.map((p, idx) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#171A2A] border border-slate-200 dark:border-white/10">
              <div>
                <span className="font-bold">{p.title}</span>{' '}
                <span className="text-slate-500">({p.category} · {p.href})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => movePinned(idx, -1)} className="p-1.5 rounded bg-white dark:bg-[#070910]"><ArrowUp className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => movePinned(idx, 1)} className="p-1.5 rounded bg-white dark:bg-[#070910]"><ArrowDown className="w-3.5 h-3.5" /></button>
                <button
                  type="button"
                  onClick={() => togglePin(p.id)}
                  className={`px-3 py-1 rounded font-bold ${
                    p.isPinned ? 'bg-emerald-600 text-white' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
                >
                  {p.isPinned ? 'Pinned' : 'Unpinned'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Schedule New DPP Set */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10121F] p-6 space-y-4">
        <h2 className="text-base font-extrabold">Schedule New DPP Set ({dpps.length})</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          <input
            type="text"
            value={newDppTitle}
            onChange={(e) => setNewDppTitle(e.target.value)}
            placeholder="DPP Set Title (e.g., Rotational Equilibrium Sprint)..."
            className="flex-1 min-w-[220px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10"
          />
          <select
            value={newDppSubject}
            onChange={(e) => setNewDppSubject(e.target.value as 'physics' | 'chemistry' | 'mathematics')}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070910] border border-slate-200 dark:border-white/10"
          >
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="mathematics">Mathematics</option>
          </select>
          <button type="button" onClick={addDpp} className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#A66BFF] text-white font-bold">
            <Plus className="w-3.5 h-3.5" /> Add DPP
          </button>
        </div>

        <div className="space-y-1.5 text-xs">
          {dpps.map((d) => (
            <div key={d.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-[#171A2A]">
              <span><strong>{d.title}</strong> · {d.publicationLabel}</span>
              <button
                type="button"
                onClick={() => {
                  const next = dpps.filter((x) => x.id !== d.id);
                  setDpps(next);
                  saveJEEDPPSets(next);
                }}
                className="p-1 text-slate-400 hover:text-rose-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
