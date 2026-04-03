import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getTodayKey } from '../utils/dateUtils';
import { rollReward } from '../data/rewards';

export function useRewards() {
  const [inventory, setInventory] = useLocalStorage('ht_inventory', []);
  const [rewardHistory, setRewardHistory] = useLocalStorage('ht_reward_history', []);
  const [lastClaimDate, setLastClaimDate] = useLocalStorage('ht_last_claim_date', null);

  const canClaimDaily = useCallback(() => {
    const today = getTodayKey();
    return lastClaimDate !== today;
  }, [lastClaimDate]);

  const claimDailyReward = useCallback(() => {
    const today = getTodayKey();
    if (lastClaimDate === today) return null;

    const reward = rollReward();
    const rewardInstance = {
      ...reward,
      instanceId: 'ri_' + Date.now(),
      claimedAt: Date.now(),
      dateKey: today,
    };

    setInventory(prev => [...prev, rewardInstance]);
    setRewardHistory(prev => [...prev, rewardInstance]);
    setLastClaimDate(today);

    return rewardInstance;
  }, [lastClaimDate, setInventory, setRewardHistory, setLastClaimDate]);

  const addRewardToInventory = useCallback((reward) => {
    const rewardInstance = {
      ...reward,
      instanceId: 'ri_' + Date.now(),
      claimedAt: Date.now(),
    };
    setInventory(prev => [...prev, rewardInstance]);
    return rewardInstance;
  }, [setInventory]);

  const getInventoryByType = useCallback((type) => {
    return inventory.filter(item => item.type === type);
  }, [inventory]);

  const getInventoryByRarity = useCallback((rarity) => {
    return inventory.filter(item => item.rarity === rarity);
  }, [inventory]);

  return {
    inventory,
    rewardHistory,
    lastClaimDate,
    canClaimDaily,
    claimDailyReward,
    addRewardToInventory,
    getInventoryByType,
    getInventoryByRarity,
  };
}
