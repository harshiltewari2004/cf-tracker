import type { Transition } from 'framer-motion';
import { LayoutDashboard, ListTodo, Target, Trophy, Settings } from 'lucide-react';


export const QUERY_STALE_TIME_MS = 5 * 60 * 1000;
export const PASSWORD = {
  MIN_LENGTH: 8,
} as const;
export const CF_HANDLE_MIN_LENGTH = 3;
export const CF_HANDLE_MAX_LENGTH = 24;
export const CF_HANDLE_REGEX = /^[a-zA-Z0-9_]+$/;
export const INGEST_POLL_INTERVAL_MS = 3000;
export const DASHBOARD_RECENT_CONTESTS_LIMIT = 3;
export const DASHBOARD_TOP_GAPS_LIMIT = 3;
export const RELIABILITY_WINDOW = 6;  
export const RELIABILITY_TARGET = 4;   
export const BENCHMARK_STALE_TIME_MS = 24 * 60 * 60 * 1000;
export const BUCKET_ORDER = [
  '800-1000',
  '1000-1200',
  '1200-1400',
  '1400-1600',
  '1600-1800',
  '1800-2000',
  '2000-2200',
  '2200-2400',
  '2400-2600',
  '2600-2800',
  '2800-3000',
  '3000-3200',
  '3200-3400',
  '3400-3600',
] as const;


export const BUCKET_HEADER_COLORS: Record<string, string> = {
  '800-1000': '#808080',   
  '1000-1200': '#808080',
  '1200-1400': '#008000',  
  '1400-1600': '#03A89E',  
  '1600-1800': '#0000FF',  
  '1800-2000': '#0000FF',
  '2000-2200': '#AA00AA',  
  '2200-2400': '#FF8C00',  
  '2400-2600': '#FF0000',  
  '2600-2800': '#FF0000',
  '2800-3000': '#FF0000',
  '3000-3200': '#FF0000',
  '3200-3400': '#FF0000',
  '3400-3600': '#FF0000',
};


export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/plan', label: 'Plan', icon: ListTodo },
  { to: '/weakness', label: 'Weakness', icon: Target },
  { to: '/contests', label: 'Contests', icon: Trophy },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const;

export const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } satisfies Transition,
};

// Weakness ledger (D-PB-3)
export const COLD_START_SOLVES = 20; // 02 §1 cold start threshold
export const LEDGER_SPARK_WIDTH = 56;
export const LEDGER_SPARK_HEIGHT = 16;

// Codeforces rank tiers (D-PD-2). minRating is inclusive; checked top-down.
export const RANK_TIERS = [
  { minRating: 2400, color: '#ff0000' },
  { minRating: 2100, color: '#ff8c00' },
  { minRating: 1900, color: '#aa00aa' },
  { minRating: 1600, color: '#0000ff' },
  { minRating: 1400, color: '#03a89e' },
  { minRating: 1200, color: '#008000' },
  { minRating: 0, color: '#808080' },
] as const;

// Motion (D-PD-3) — 05 §8: transitions, not decoration
export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;
export const MOTION_ENTER_S = 0.24;
export const MOTION_STAGGER_S = 0.06;
export const MOTION_ENTER_OFFSET_PX = 8;
export const MOTION_POP = { type: 'spring', stiffness: 500, damping: 18 } as const;