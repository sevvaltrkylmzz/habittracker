export const RANKS = [
  { id: 'bronze', name: 'Bronz', icon: '🥉', color: '#cd7f32', minXP: 0, maxXP: 500 },
  { id: 'silver', name: 'Gümüş', icon: '🥈', color: '#c0c0c0', minXP: 500, maxXP: 1500 },
  { id: 'gold', name: 'Altın', icon: '🥇', color: '#ffd700', minXP: 1500, maxXP: 3500 },
  { id: 'platinum', name: 'Platin', icon: '💎', color: '#00e5ff', minXP: 3500, maxXP: 7000 },
  { id: 'diamond', name: 'Elmas', icon: '💠', color: '#b388ff', minXP: 7000, maxXP: 12000 },
  { id: 'master', name: 'Usta', icon: '👑', color: '#ff6d00', minXP: 12000, maxXP: 20000 },
  { id: 'legend', name: 'Efsane', icon: '🏆', color: '#ff1744', minXP: 20000, maxXP: Infinity },
];

export function getRankForXP(xp) {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].minXP) return RANKS[i];
  }
  return RANKS[0];
}

export function getNextRank(currentRank) {
  const idx = RANKS.findIndex(r => r.id === currentRank.id);
  if (idx < RANKS.length - 1) return RANKS[idx + 1];
  return null;
}

export function getXPProgress(xp) {
  const rank = getRankForXP(xp);
  const next = getNextRank(rank);
  if (!next) return { rank, nextRank: null, progress: 1, xpInRank: 0, xpNeeded: 0 };
  const xpInRank = xp - rank.minXP;
  const xpNeeded = next.minXP - rank.minXP;
  return { rank, nextRank: next, progress: xpInRank / xpNeeded, xpInRank, xpNeeded };
}
