import { IITDifficulty, IITSubjectId } from './iit';

export interface JEEAnnouncement {
  id: string;
  message: string;
  linkLabel?: string;
  linkUrl?: string;
  isActive: boolean;
}

export interface JEEPinnedResource {
  id: string;
  title: string;
  category: string;
  provider: string;
  description: string;
  href: string;
  isExternal: boolean;
  isPinned: boolean;
  displayOrder: number;
  badgeLetter: string;
}

export interface MindMapNodeItem {
  id: string;
  label: string;
  summary: string;
  parentId?: string;
  href?: string;
  tag?: 'concept' | 'formula' | 'question' | 'trap';
}

export interface JEEMindMap {
  id: string;
  chapterId: string;
  subject: IITSubjectId;
  title: string;
  nodes: MindMapNodeItem[];
  isPublished: boolean;
}

export interface JEEDPPSet {
  id: string;
  title: string;
  publicationLabel: string;
  subject: IITSubjectId | 'mixed';
  chapterId?: string;
  difficulty: IITDifficulty | 'Mixed';
  estimatedMinutes: number;
  questionIds: string[];
  isSampleDemo: boolean;
  scheduledDate?: string;
}

export interface JEEDPPAttempt {
  id: string;
  dppId: string;
  title: string;
  correctCount: number;
  incorrectCount: number;
  totalQuestions: number;
  timedMode: boolean;
  completedAt: string;
  wrongQuestionIds: string[];
}

export interface JEEStudyMaterialItem {
  id: string;
  kind: 'book' | 'coaching_material';
  title: string;
  authorOrProvider: string;
  subject: IITSubjectId | 'pcm';
  chapterId?: string;
  examRelevance: string;
  editionOrYear?: string;
  description: string;
  resourceType: string;
  sourceAttribution: string;
  availability: 'open_access' | 'external_publisher' | 'admin_authorized' | 'unavailable';
  accessUrl?: string;
  isPublished: boolean;
}

export interface JEEGiveawayItem {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  eligibility: string;
  rules: string;
  status: 'upcoming' | 'active' | 'ended';
  entryUrl?: string;
  isPublished: boolean;
}
