import { useAuthStore } from '@/stores/authStore';
import { IngestStatusBanner } from '@/components/shared/IngestStatusBanner';
import { ratingToRankColor } from '@/lib/rankColors';

const getInitials = (name?: string) =>
  (name ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || '?';

const RELATIVE = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['month', 2592000],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
];

const syncedAgo = (iso: string) => {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return RELATIVE.format(Math.round(seconds / size), unit);
  }
  return 'just now';
};

// Logout lives in Settings only (D-PD-3). Sync time is read-only — no manual sync (04 §14, D-PD-4)
export const Topbar = () => {
  const user = useAuthStore((s) => s.user);
  const cf = user?.cf;

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-6">
      <IngestStatusBanner />
      <div className="flex items-center gap-3">
        {cf?.lastSyncedAt && (
          <span className="hidden text-xs text-slate-500 sm:inline">Synced {syncedAgo(cf.lastSyncedAt)}</span>
        )}
        {cf?.handle && (
          <span
            className="font-mono text-sm font-semibold"
            style={{ color: ratingToRankColor(cf.currentRating) }}
          >
            {cf.handle}
          </span>
        )}
        <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
          {getInitials(user?.name)}
        </div>
        <span className="hidden text-sm font-semibold text-slate-900 sm:inline">{user?.name}</span>
      </div>
    </header>
  );
};
