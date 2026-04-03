import { RARITY_COLORS } from '../data/achievements';

export default function RewardCard({ reward, equipped = false, onEquip, showEquip = false }) {
  const rarity = RARITY_COLORS[reward.rarity];

  return (
    <div className={`reward-card ${equipped ? 'equipped' : ''}`} style={{ borderColor: rarity.color }}>
      <div className="reward-card-glow" style={{ background: rarity.color }} />
      <div className="reward-icon-wrap">
        <span className="reward-icon">{reward.icon}</span>
      </div>
      <div className="reward-info">
        <span className="reward-name">{reward.name}</span>
        <span className="reward-desc">{reward.description}</span>
        <span className="reward-rarity-tag" style={{ color: RARITY_COLORS[reward.rarity].color, background: RARITY_COLORS[reward.rarity].bg }}>
          {RARITY_COLORS[reward.rarity].label}
        </span>
      </div>
      {showEquip && (
        <button 
          className={`reward-equip-btn ${equipped ? 'active' : ''}`}
          onClick={onEquip}
        >
          {equipped ? 'Kuşanıldı' : 'Kuşan'}
        </button>
      )}
    </div>
  );
}
