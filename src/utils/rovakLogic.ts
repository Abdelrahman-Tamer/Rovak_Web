import type {
  BulletDecision,
  MissingSkillChip,
  RadarFilter,
  RadarJob,
  StudioBullet,
  StudioMode,
} from '../data/content';

export type AppRoute = '/' | '/privacy' | '/delete-account';

export function normalizeAppRoute(pathname: string): AppRoute {
  const cleaned = pathname.trim().replace(/\/+$/, '').toLowerCase();
  if (cleaned === '/privacy') return '/privacy';
  if (cleaned === '/delete-account') return '/delete-account';
  return '/';
}

export function filterRadarJobs(jobs: RadarJob[], filter: RadarFilter): RadarJob[] {
  const nonTop = jobs.filter((job) => !job.isTopSignal);
  switch (filter) {
    case 'high-match':
      return nonTop.filter((job) => job.match >= 90);
    case 'remote':
      return nonTop.filter((job) => job.isRemote);
    case 'mena':
      return nonTop.filter((job) => job.isMena);
    case 'all':
    default:
      return nonTop;
  }
}

export function getTopSignalJob(jobs: RadarJob[], filter: RadarFilter): RadarJob | null {
  const top = jobs.find((job) => job.isTopSignal);
  if (!top) return null;
  if (filter === 'mena' && !top.isMena) {
    const menaTop = [...jobs]
      .filter((job) => job.isMena)
      .sort((a, b) => b.match - a.match)[0];
    return menaTop ?? top;
  }
  return top;
}

const MODE_BASELINE_BONUS: Record<StudioMode, number> = {
  'fact-only': 0,
  balanced: 1,
  'ats-boost': 2,
};

export function calculateStudioAtsScore(
  baseScore: number,
  mode: StudioMode,
  decisions: Record<string, BulletDecision>,
  bullets: StudioBullet[],
): {
  currentScore: number;
  projectedScore: number;
  acceptedCount: number;
  totalCount: number;
} {
  let acceptedGain = 0;
  let potentialGain = 0;
  let acceptedCount = 0;

  for (const bullet of bullets) {
    const variant = bullet.variants[mode];
    const decision = decisions[bullet.id] ?? 'pending';
    // Weighted contribution to the 82 -> 96 ATS scale
    const weightedDelta = Math.round(variant.matchDelta * 0.6);

    if (decision === 'accepted') {
      acceptedGain += weightedDelta;
      potentialGain += weightedDelta;
      acceptedCount += 1;
    } else if (decision === 'pending') {
      potentialGain += weightedDelta;
    }
  }

  const modeBonus = acceptedCount > 0 ? MODE_BASELINE_BONUS[mode] : 0;
  const projectedBonus = potentialGain > 0 ? MODE_BASELINE_BONUS[mode] : 0;
  const currentScore = Math.min(99, baseScore + acceptedGain + modeBonus);
  const projectedScore = Math.min(99, baseScore + potentialGain + projectedBonus);

  return {
    currentScore,
    projectedScore,
    acceptedCount,
    totalCount: bullets.length,
  };
}

export interface PillarBreakdown {
  skills: number;
  experience: number;
  roleFit: number;
  overall: number;
}

export function calculatePillarMatch(
  base: { skills: number; experience: number; roleFit: number },
  addedSkillIds: string[],
  catalog: MissingSkillChip[],
): PillarBreakdown {
  const active = catalog.filter((chip) => addedSkillIds.includes(chip.id));
  const skillsBoost = active.reduce((acc, item) => acc + item.skillsBoost, 0);
  const roleFitBoost = active.reduce((acc, item) => acc + item.roleFitBoost, 0);

  const skills = Math.min(100, base.skills + skillsBoost);
  const experience = Math.min(100, base.experience);
  const roleFit = Math.min(100, base.roleFit + roleFitBoost);
  const overall = Math.round(skills * 0.55 + experience * 0.2 + roleFit * 0.25);

  return { skills, experience, roleFit, overall };
}
