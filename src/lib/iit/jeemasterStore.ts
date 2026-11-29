import {
  DEFAULT_JEE_ANNOUNCEMENT,
  DEFAULT_PINNED_RESOURCES,
  INITIAL_DPP_SETS,
  INITIAL_GIVEAWAYS,
  INITIAL_MIND_MAPS,
  INITIAL_STUDY_MATERIALS,
} from '@/data/iit/jeemasterCatalog';
import { ALL_IIT_FORMULAS, IIT_CHAPTERS } from '@/data/iit';
import { buildAllChapterMindMaps } from '@/data/iit/deepChapterEnricher';
import { IITFormula } from '@/types/iit';
import {
  JEEAnnouncement,
  JEEDPPAttempt,
  JEEDPPSet,
  JEEGiveawayItem,
  JEEMindMap,
  JEEPinnedResource,
  JEEStudyMaterialItem,
} from '@/types/jeemaster';

const ANNOUNCEMENT_KEY = 'jeemaster_announcement_v1';
const PINNED_KEY = 'jeemaster_pinned_resources_v1';
const MINDMAPS_KEY = 'jeemaster_mind_maps_v1';
const DPP_SETS_KEY = 'jeemaster_dpp_sets_v1';
const DPP_ATTEMPTS_KEY = 'jeemaster_dpp_attempts_v1';
const MATERIALS_KEY = 'jeemaster_study_materials_v1';
const GIVEAWAYS_KEY = 'jeemaster_giveaways_v1';
const RESOURCE_BM_KEY = 'jeemaster_resource_bookmarks_v1';

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, val: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
    window.dispatchEvent(new Event('jeemaster_cms_updated'));
  } catch {
    // ignore storage quota errors
  }
}

export function getJEEAnnouncement(): JEEAnnouncement {
  return readJson<JEEAnnouncement>(ANNOUNCEMENT_KEY, DEFAULT_JEE_ANNOUNCEMENT);
}

export function saveJEEAnnouncement(a: JEEAnnouncement): void {
  writeJson(ANNOUNCEMENT_KEY, a);
}

export function getJEEPinnedResources(): JEEPinnedResource[] {
  return readJson<JEEPinnedResource[]>(PINNED_KEY, DEFAULT_PINNED_RESOURCES).sort(
    (a, b) => a.displayOrder - b.displayOrder
  );
}

export function saveJEEPinnedResources(items: JEEPinnedResource[]): void {
  writeJson(PINNED_KEY, items);
}

export function getJEEMindMaps(): JEEMindMap[] {
  const formulasByChapter: Record<string, IITFormula[]> = {};
  for (const f of ALL_IIT_FORMULAS) {
    if (!formulasByChapter[f.chapterId]) formulasByChapter[f.chapterId] = [];
    formulasByChapter[f.chapterId].push(f);
  }
  const allDefaults = buildAllChapterMindMaps(IIT_CHAPTERS, INITIAL_MIND_MAPS, formulasByChapter);
  return readJson<JEEMindMap[]>(MINDMAPS_KEY, allDefaults);
}

export function getMindMapForChapter(chapterId: string): JEEMindMap | undefined {
  return getJEEMindMaps().find((m) => m.chapterId === chapterId && m.isPublished);
}

export function saveJEEMindMaps(items: JEEMindMap[]): void {
  writeJson(MINDMAPS_KEY, items);
}

export function getJEEDPPSets(): JEEDPPSet[] {
  return readJson<JEEDPPSet[]>(DPP_SETS_KEY, INITIAL_DPP_SETS);
}

export function saveJEEDPPSets(sets: JEEDPPSet[]): void {
  writeJson(DPP_SETS_KEY, sets);
}

export function getJEEDPPAttempts(): JEEDPPAttempt[] {
  return readJson<JEEDPPAttempt[]>(DPP_ATTEMPTS_KEY, []);
}

export function saveJEEDPPAttempt(att: JEEDPPAttempt): void {
  const existing = getJEEDPPAttempts();
  writeJson(DPP_ATTEMPTS_KEY, [att, ...existing]);
}

export function getJEEStudyMaterials(): JEEStudyMaterialItem[] {
  return readJson<JEEStudyMaterialItem[]>(MATERIALS_KEY, INITIAL_STUDY_MATERIALS);
}

export function saveJEEStudyMaterials(items: JEEStudyMaterialItem[]): void {
  writeJson(MATERIALS_KEY, items);
}

export function getJEEGiveaways(): JEEGiveawayItem[] {
  return readJson<JEEGiveawayItem[]>(GIVEAWAYS_KEY, INITIAL_GIVEAWAYS);
}

export function saveJEEGiveaways(items: JEEGiveawayItem[]): void {
  writeJson(GIVEAWAYS_KEY, items);
}

export function getResourceBookmarks(): { favorites: string[]; readingList: string[] } {
  return readJson(RESOURCE_BM_KEY, { favorites: [], readingList: [] });
}

export function toggleResourceBookmark(id: string, list: 'favorites' | 'readingList'): void {
  const cur = getResourceBookmarks();
  const arr = cur[list];
  const nextArr = arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
  writeJson(RESOURCE_BM_KEY, { ...cur, [list]: nextArr });
}
