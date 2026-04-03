import { useState } from 'react';
import { RARITY_COLORS } from '../data/achievements';

export default function MysteryChest({ onOpen, canClaim }) {
  const [state, setState] = useState('idle'); // idle, opening, revealed
  const [reward, setReward] = useState(null);

  const handleOpen = () => {
    if (!canClaim || state !== 'idle') return;
    setState('opening');
    setTimeout(() => {
      const claimed = onOpen();
      setReward(claimed);
      setState('revealed');
    }, 1500);
  };

  const rarity = reward ? RARITY_COLORS[reward.rarity] : null;

  if (!canClaim && state === 'idle') {
    return (
      <div className="mystery-chest claimed">
        <div className="chest-icon">🎁</div>
        <span className="chest-label">{canClaim ? 'Açmak için dokun' : 'Yarın tekrar gel'}</span>
        <span className="chest-sublabel">{canClaim ? 'Yeni ödül mevcut' : 'Sonraki ödül 24 saat içinde'}</span>
      </div>
    );
  }

  return (
    <div className={`mystery-chest ${state}`}>
      {state === 'idle' && (
        <>
          <div className="chest-icon clickable" onClick={handleOpen}>🎁</div>
          <p className="chest-label">Gizemli Ödül Seni Bekliyor!</p>
          <button className="chest-open-btn" onClick={handleOpen}>
            Açmak için dokun
          </button>
        </>
      )}
      {state === 'opening' && (
        <div className="chest-opening">
          <div className="chest-icon shaking">🎁</div>
          <div className="chest-sparkles">✨</div>
        </div>
      )}
      {state === 'revealed' && reward && (
        <div className="chest-revealed" style={{ '--rarity-color': rarity.color }}>
          <div className="chest-reward-glow" />
          <span className="chest-reward-icon">{reward.icon}</span>
          <h3 className="chest-reward-name">{reward.name}</h3>
          <span className="chest-reward-rarity" style={{ color: rarity.color }}>{rarity.label}</span>
          <p className="chest-reward-desc">{reward.description}</p>
          <button className="chest-claim-btn" onClick={() => setState('idle')}>
            Almak için dokun
          </button>
        </div>
      )}
    </div>
  );
}
