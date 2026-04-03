export const REWARD_POOL = [
  // XP Güçlendirmeleri
  { id: 'r1', name: 'XP Kıvılcım', description: '+25 bonus XP', icon: '⚡', type: 'consumable', rarity: 'common', effect: { type: 'xp_boost', value: 25 } },
  { id: 'r2', name: 'XP Dalgası', description: '+75 bonus XP', icon: '🔋', type: 'consumable', rarity: 'rare', effect: { type: 'xp_boost', value: 75 } },
  { id: 'r3', name: 'XP Fırtınası', description: '+200 bonus XP', icon: '⛈️', type: 'consumable', rarity: 'epic', effect: { type: 'xp_boost', value: 200 } },
  { id: 'r4', name: 'XP Süpernova', description: '+500 bonus XP', icon: '💥', type: 'consumable', rarity: 'legendary', effect: { type: 'xp_boost', value: 500 } },

  // Seri Kalkanları
  { id: 'r5', name: 'Seri Kalkanı', description: '1 kaçırılan gün için serini koru', icon: '🛡️', type: 'consumable', rarity: 'rare', effect: { type: 'streak_shield', value: 1 } },
  { id: 'r6', name: 'Titanyum Kalkan', description: '3 kaçırılan gün için serini koru', icon: '🔰', type: 'consumable', rarity: 'epic', effect: { type: 'streak_shield', value: 3 } },

  // Rozetler
  { id: 'r7', name: 'Yıldız Rozeti', description: 'Profilin için parlayan bir yıldız', icon: '⭐', type: 'badge', rarity: 'common', equippable: true },
  { id: 'r8', name: 'Ateş Rozeti', description: 'Yanan tutkunun göster', icon: '🔥', type: 'badge', rarity: 'common', equippable: true },
  { id: 'r9', name: 'Şimşek Rozeti', description: 'Hız ve güç bir arada', icon: '⚡', type: 'badge', rarity: 'rare', equippable: true },
  { id: 'r10', name: 'Kristal Rozet', description: 'Nadir adanmışlık kristali', icon: '💎', type: 'badge', rarity: 'epic', equippable: true },
  { id: 'r11', name: 'Taç Rozeti', description: 'Gerçek bir şampiyonun işareti', icon: '👑', type: 'badge', rarity: 'legendary', equippable: true },

  // Unvanlar
  { id: 'r12', name: 'Tutarlı', description: 'Unvan: Tutarlı', icon: '📛', type: 'title', rarity: 'common', equippable: true, titleText: 'Tutarlı' },
  { id: 'r13', name: 'Alışkanlık Makinesi', description: 'Unvan: Alışkanlık Makinesi', icon: '🤖', type: 'title', rarity: 'rare', equippable: true, titleText: 'Alışkanlık Makinesi' },
  { id: 'r14', name: 'Durdurulamaz Güç', description: 'Unvan: Durdurulamaz Güç', icon: '🌊', type: 'title', rarity: 'epic', equippable: true, titleText: 'Durdurulamaz Güç' },
  { id: 'r15', name: 'Yaşayan Efsane', description: 'Unvan: Yaşayan Efsane', icon: '🏛️', type: 'title', rarity: 'legendary', equippable: true, titleText: 'Yaşayan Efsane' },

  // Profil Çerçeveleri
  { id: 'r16', name: 'Gümüş Çerçeve', description: 'Şık bir gümüş profil çerçevesi', icon: '🖼️', type: 'frame', rarity: 'common', equippable: true, frameColor: '#c0c0c0' },
  { id: 'r17', name: 'Altın Çerçeve', description: 'Altın profil çerçevesi', icon: '🖼️', type: 'frame', rarity: 'rare', equippable: true, frameColor: '#ffd700' },
  { id: 'r18', name: 'Aurora Çerçeve', description: 'Parıldayan aurora profil çerçevesi', icon: '🖼️', type: 'frame', rarity: 'epic', equippable: true, frameColor: '#00e5ff' },
  { id: 'r19', name: 'İnferno Çerçeve', description: 'Alevli inferno profil çerçevesi', icon: '🖼️', type: 'frame', rarity: 'legendary', equippable: true, frameColor: '#ff1744' },

  // Koleksiyon Eşyaları
  { id: 'r20', name: 'Şanslı Bozuk Para', description: 'İyi şans getiren bir bozuk para', icon: '🪙', type: 'collectible', rarity: 'common' },
  { id: 'r21', name: 'Mistik Mücevher', description: 'Kadim güç taşıyan bir mücevher', icon: '💠', type: 'collectible', rarity: 'rare' },
  { id: 'r22', name: 'Ejderha Pulu', description: 'Efsanevi bir ejderhanın pulu', icon: '🐉', type: 'collectible', rarity: 'epic' },
  { id: 'r23', name: 'Anka Tüyü', description: 'Yeniden doğuş ve dayanıklılık tüyü', icon: '🪶', type: 'collectible', rarity: 'legendary' },
];

export const RARITY_WEIGHTS = {
  common: 55,
  rare: 28,
  epic: 13,
  legendary: 4,
};

export function rollReward() {
  const roll = Math.random() * 100;
  let rarity;
  if (roll < RARITY_WEIGHTS.legendary) rarity = 'legendary';
  else if (roll < RARITY_WEIGHTS.legendary + RARITY_WEIGHTS.epic) rarity = 'epic';
  else if (roll < RARITY_WEIGHTS.legendary + RARITY_WEIGHTS.epic + RARITY_WEIGHTS.rare) rarity = 'rare';
  else rarity = 'common';

  const pool = REWARD_POOL.filter(r => r.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}
