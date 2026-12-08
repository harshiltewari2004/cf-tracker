import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

import { ratingToRankColor } from '@/lib/rankColors';
import { MOTION_POP } from '@/lib/constants';

import type { PlanProblemStatus, ProblemSummary } from '@/types/models';

import { TopicBadge } from './TopicBadge';

interface ProblemCardProps {
  problem: ProblemSummary;
  status?: PlanProblemStatus;
  onSolve?: () => void;
  onReplace?: () => void;
  isSolving?: boolean;
}

const StatusBadge = ({ status }: { status: PlanProblemStatus }) => {
  if (status === 'solved') {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
        <motion.span className="inline-flex" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={MOTION_POP}>
          <Check className="h-3.5 w-3.5" aria-hidden />
        </motion.span>
        Solved
      </span>
    );
  }
  if (status === 'pending') {
    return (
      <span className="whitespace-nowrap rounded-full bg-pending/15 px-2 py-0.5 text-xs font-medium text-pending-foreground">
        Pending
      </span>
    );
  }
  return (
    <span className="whitespace-nowrap rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
      {status}
    </span>
  );
};

export const ProblemCard = ({ problem, status, onSolve, onReplace, isSolving }: ProblemCardProps) => {
  const isPending = status === 'pending';

  return (
    <div className="card-lift flex flex-col gap-3 rounded-xl border bg-white p-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <a
          href={problem.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium hover:text-brand hover:underline"
        >
          {problem.name}
        </a>
        <div className="mt-1 flex flex-wrap items-center gap-1">
          {/* D-PD-2: rank colour is identity only — problem rating, never buckets */}
          <span className="font-mono text-sm font-semibold" style={{ color: ratingToRankColor(problem.rating) }}>
            {problem.rating}
          </span>
          {problem.tags.map((tag) => (
            <TopicBadge key={tag} topic={tag} />
          ))}
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {status && <StatusBadge status={status} />}
        {isPending && onSolve && (
          <button
            onClick={onSolve}
            disabled={isSolving}
            className="whitespace-nowrap rounded-md bg-brand px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-brand/90 active:scale-[0.98] disabled:opacity-50"
          >
            Mark solved
          </button>
        )}
        {isPending && onReplace && (
          <button
            onClick={onReplace}
            className="whitespace-nowrap rounded-md border px-3 py-1 text-sm text-slate-600 transition-colors hover:bg-slate-50 active:scale-[0.98]"
          >
            Can't solve this
          </button>
        )}
      </div>
    </div>
  );
};
