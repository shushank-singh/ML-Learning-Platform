'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Search,
  Download,
  ChevronRight,
  ChevronDown,
  Network,
} from 'lucide-react';
import { JEEMindMap } from '@/types/jeemaster';

interface MindMapViewerProps {
  mindMap?: JEEMindMap;
  chapterTitle?: string;
}

const TAG_COLORS = {
  concept: 'border-[#4F8CFF]/50 bg-[#4F8CFF]/10 text-[#4F8CFF]',
  formula: 'border-[#A66BFF]/50 bg-[#A66BFF]/10 text-[#A66BFF]',
  question: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-500',
  trap: 'border-rose-500/50 bg-rose-500/10 text-rose-500',
};

export const MindMapViewer: React.FC<MindMapViewerProps> = ({ mindMap, chapterTitle }) => {
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState('');

  const matchingIds = useMemo(() => {
    if (!mindMap || !query.trim()) return new Set<string>();
    const q = query.trim().toLowerCase();
    return new Set(
      mindMap.nodes
        .filter((n) => n.label.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q))
        .map((n) => n.id)
    );
  }, [mindMap, query]);

  if (!mindMap || mindMap.nodes.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-white/10 jee-card p-10 text-center space-y-3">
        <Network className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="text-base font-extrabold text-slate-900 dark:text-[#F5F7FF]">
          No Published Mind Map Yet{chapterTitle ? ` for ${chapterTitle}` : ''}
        </h2>
        <p className="text-xs text-slate-500 dark:text-[#9AA6BF] max-w-md mx-auto">
          We never render empty placeholder diagrams as completed resources. Administrators can author and publish a concept graph for this chapter in the CMS.
        </p>
        <Link
          href="/iit/admin"
          className="inline-block px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#A66BFF] text-white text-xs font-bold"
        >
          Author Mind Map in CMS
        </Link>
      </div>
    );
  }

  const root = mindMap.nodes.find((n) => !n.parentId) || mindMap.nodes[0];
  const children = mindMap.nodes.filter((n) => n.id !== root.id);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(mindMap, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mindMap.chapterId}-mindmap.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`rounded-3xl border border-slate-200 dark:border-white/10 jee-card p-5 space-y-4 ${
        fullscreen ? 'fixed inset-4 z-50 overflow-auto shadow-2xl' : ''
      }`}
    >
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-bold uppercase text-[#A66BFF]">
            {mindMap.subject} Concept Graph
          </span>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-[#F5F7FF]">
            {mindMap.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find node..."
              className="pl-8 pr-2.5 py-1.5 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10 text-xs w-36"
            />
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10 text-xs font-semibold"
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{collapsed ? 'Expand' : 'Collapse'}</span>
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
            className="p-1.5 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono px-1">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
            className="p-1.5 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={exportJson}
            className="p-1.5 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10"
            title="Export Mind Map JSON"
            aria-label="Export Mind Map JSON"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="p-1.5 rounded-xl jee-card-elevated border border-slate-200 dark:border-white/10"
            aria-label="Toggle fullscreen"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Hierarchical Canvas */}
      <div className="overflow-auto p-4 rounded-2xl bg-slate-50/70 dark:bg-[#070910] border border-slate-200 dark:border-white/5">
        <div
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
          className="space-y-6 transition-transform"
        >
          {/* Root Node */}
          <div className="max-w-lg mx-auto p-4 rounded-2xl bg-gradient-to-r from-[#4F8CFF]/20 to-[#A66BFF]/20 border border-[#4F8CFF]/50 text-center space-y-1">
            <div className="text-sm font-extrabold text-slate-900 dark:text-[#F5F7FF]">
              {root.label}
            </div>
            <p className="text-xs text-slate-600 dark:text-[#9AA6BF]">{root.summary}</p>
            {root.href && (
              <Link href={root.href} className="inline-block text-[11px] font-bold text-[#4F8CFF] underline pt-1">
                Open Chapter Workspace →
              </Link>
            )}
          </div>

          {!collapsed && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {children.map((node) => {
                const isMatch = matchingIds.has(node.id);
                const badgeCls = TAG_COLORS[node.tag || 'concept'];
                return (
                  <div
                    key={node.id}
                    className={`p-4 rounded-2xl border jee-card space-y-2 transition-all ${
                      isMatch ? 'ring-2 ring-amber-400 border-amber-400' : 'border-slate-200 dark:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-slate-900 dark:text-[#F5F7FF]">
                        ↳ {node.label}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${badgeCls}`}>
                        {node.tag || 'concept'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-[#9AA6BF] leading-relaxed">
                      {node.summary}
                    </p>
                    {node.href && (
                      <Link href={node.href} className="inline-block text-[11px] font-bold text-[#4F8CFF] hover:underline">
                        Jump to Resource →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
