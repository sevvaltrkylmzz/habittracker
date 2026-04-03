import { useState, useCallback } from 'react';
import { Gift, Trophy, Star, Frame, Tag, Package } from 'lucide-react';
import AchievementBadge from '../components/AchievementBadge';
import RewardCard from '../components/RewardCard';
import MysteryChest from '../components/MysteryChest';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';
import { useRewards } from '../hooks/useRewards';
import { useGameState } from '../hooks/useGameState';
import { ACHIEVEMENTS } from '../data/achievements';

const TABS = [
  { id: 'daily', label: 'Günlük', icon: Gift },
  { id: 'achievements', label: 'Başarılar', icon: Trophy },
  { id: 'badges', label: 'Rozetler', icon: Star },
  { id: 'titles', label: 'Unvanlar', icon: Tag },
  { id: 'items', label: 'Eşyalar', icon: Package },
];

export default function RewardsPage() {
  const [activeTab, setActiveTab] = useState('daily');
  const { inventory, canClaimDaily, claimDailyReward } = useRewards();
  const { gameState, recordRewardOpened, addXP, equipItem, checkAchievements } = useGameState();
  const [toast, setToast] = useState({ visible: false, message: '', icon: '✨' });

  const handleClaimReward = useCallback(() => {
    const reward = claimDailyReward();
    if (reward) {
      recordRewardOpened(reward.rarity === 'legendary');
      if (reward.effect?.type === 'xp_boost') {
        addXP(reward.effect.value);
      }
      checkAchievements();
    }
    return reward;
  }, [claimDailyReward, recordRewardOpened, addXP, checkAchievements]);

  const badges = inventory.filter(i => i.type === 'badge');
  const titles = inventory.filter(i => i.type === 'title');
  const items = inventory.filter(i => ['collectible', 'consumable', 'frame'].includes(i.type));

  return (
    <div className="page rewards-page">
      <div className="page-header-simple">
        <h1 className="page-title-main">Ödüller</h1>
        <p className="page-subtitle">Kazan. Topla. Kuşan.</p>
      </div>

      {/* Tabs */}
      <div className="rewards-tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`rewards-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <Toast {...toast} onHide={() => setToast(t => ({ ...t, visible: false }))} />

      {/* Daily Reward */}
      {activeTab === 'daily' && (
        <div className="rewards-content">
          <MysteryChest onOpen={handleClaimReward} canClaim={canClaimDaily()} />
        </div>
      )}

      {/* Achievements */}
      {activeTab === 'achievements' && (
        <div className="rewards-content">
          <div className="achievements-summary">
            <span className="achievements-count">{gameState.unlockedAchievements.length} / {ACHIEVEMENTS.length}</span>
            <span className="achievements-label">Açılan Başarılar</span>
          </div>
          <div className="achievements-grid">
            {ACHIEVEMENTS.map(a => (
              <AchievementBadge
                key={a.id}
                achievement={a}
                unlocked={gameState.unlockedAchievements.includes(a.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Badges */}
      {activeTab === 'badges' && (
        <div className="rewards-content">
          {badges.length === 0 ? (
            <EmptyState icon="⭐" title="Henüz rozet yok" message="Rozet kazanmak için gizemli ödülleri aç!" />
          ) : (
            <div className="rewards-grid">
              {badges.map(b => (
                <RewardCard
                  key={b.instanceId}
                  reward={b}
                  equipped={gameState.equippedBadge === b.id}
                  showEquip
                  onEquip={() => equipItem('badge', b.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Titles */}
      {activeTab === 'titles' && (
        <div className="rewards-content">
          {titles.length === 0 ? (
            <EmptyState icon="📛" title="Henüz unvan yok" message="Unvanların kilidini açmak için ödül kazanmaya devam et!" />
          ) : (
            <div className="rewards-grid">
              {titles.map(t => (
                <RewardCard
                  key={t.instanceId}
                  reward={t}
                  equipped={gameState.equippedTitle === t.id}
                  showEquip
                  onEquip={() => equipItem('title', t.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Items */}
      {activeTab === 'items' && (
        <div className="rewards-content">
          {items.length === 0 ? (
            <EmptyState icon="🎁" title="Henüz eşya yok" message="Eşya toplamak için gizemli ödülleri aç!" />
          ) : (
            <div className="rewards-grid">
              {items.map(item => (
                <RewardCard
                  key={item.instanceId}
                  reward={item}
                  equipped={gameState.equippedFrame === item.id}
                  showEquip={item.type === 'frame'}
                  onEquip={item.type === 'frame' ? () => equipItem('frame', item.id) : undefined}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
