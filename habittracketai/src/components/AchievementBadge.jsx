import { RARITY_COLORS } from '../data/achievements';
import { Lock } from 'lucide-react';

export default function AchievementBadge({ achievement, unlocked = false, compact = false }) {
  const rarity = RARITY_COLORS[achievement.rarity];

  if (compact) {
    return (
      <div className={`achievement-badge-compact ${unlocked ? 'unlocked' : 'locked'}`}
        style={{ borderColor: unlocked ? rarity.color : 'rgba(255,255,255,0.1)' }}
        title={`${achievement.name} — ${achievement.description}`}
      >
        <span className="achievement-icon">{unlocked ? achievement.icon : '🔒'}</span>
      </div>
    );
  }

  return (
    <div className={`achievement-badge ${unlocked ? 'unlocked' : 'locked'}`}>
      <div className="achievement-icon-wrap" style={{
        borderColor: unlocked ? rarity.color : 'rgba(255,255,255,0.1)',
        background: unlocked ? rarity.bg : 'rgba(255,255,255,0.03)',
      }}>
        <span className="achievement-icon-lg">{unlocked ? achievement.icon : '🔒'}</span>
        {unlocked && <div className="achievement-shine" />}
      </div>
      <div className="achievement-info">
        <span className="achievement-name">{achievement.name}</span>
        <span className="achievement-desc">{achievement.description}</span>
        <span className="achievement-rarity" style={{ color: rarity.color }}>{rarity.label}</span>
      </div>
    </div>
  );
}
