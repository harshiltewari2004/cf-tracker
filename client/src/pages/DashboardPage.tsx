import { motion, type Variants } from 'framer-motion';

import { DailyPlanWidget } from '@/features/dashboard/DailyPlanWidget';
import { ReliabilitySummary } from '@/features/dashboard/ReliabilitySummary';
import { RecentContestsCard } from '@/features/dashboard/RecentContestsCard';
import { TopGapsCard } from '@/features/dashboard/TopGapsCard';
import {
  MOTION_EASE,
  MOTION_ENTER_OFFSET_PX,
  MOTION_ENTER_S,
  MOTION_STAGGER_S,
} from '@/lib/constants';

const CARDS = [DailyPlanWidget, ReliabilitySummary, RecentContestsCard, TopGapsCard];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: MOTION_STAGGER_S } },
};

const item: Variants = {
  hidden: { opacity: 0, y: MOTION_ENTER_OFFSET_PX },
  show: { opacity: 1, y: 0, transition: { duration: MOTION_ENTER_S, ease: MOTION_EASE } },
};

const DashboardPage = () => (
  <motion.div className="grid gap-4 lg:grid-cols-2" variants={container} initial="hidden" animate="show">
    {CARDS.map((Card, i) => (
      <motion.div key={i} variants={item} className="[&>*]:h-full">
        <Card />
      </motion.div>
    ))}
  </motion.div>
);

export default DashboardPage;
