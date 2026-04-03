export const ACHIEVEMENTS = [
  // Tutarlılık
  { id: 'a1', name: 'İlk Adım', description: 'İlk alışkanlığını tamamla', icon: '👣', category: 'consistency', rarity: 'common', xpReward: 25, condition: { type: 'habits_completed', value: 1 } },
  { id: 'a2', name: '7 Gün Güçlü', description: '7 günlük seri yap', icon: '🔥', category: 'streak', rarity: 'common', xpReward: 75, condition: { type: 'streak', value: 7 } },
  { id: 'a3', name: 'Durdurulamaz Hafta', description: '7 gün üst üste tüm alışkanlıkları tamamla', icon: '⚡', category: 'consistency', rarity: 'rare', xpReward: 150, condition: { type: 'perfect_days', value: 7 } },
  { id: 'a4', name: 'Aylık Makine', description: '30 günlük seri yap', icon: '🗓️', category: 'streak', rarity: 'epic', xpReward: 300, condition: { type: 'streak', value: 30 } },
  { id: 'a5', name: 'Mükemmel Gün', description: 'Bir günde tüm alışkanlıkları tamamla', icon: '✨', category: 'consistency', rarity: 'common', xpReward: 50, condition: { type: 'perfect_day', value: 1 } },
  { id: 'a6', name: 'Alışkanlık Ustası', description: '5 alışkanlık oluştur', icon: '🛠️', category: 'consistency', rarity: 'common', xpReward: 30, condition: { type: 'habits_created', value: 5 } },
  { id: 'a7', name: 'Yüzüncü', description: 'Toplam 100 alışkanlık tamamla', icon: '💯', category: 'consistency', rarity: 'rare', xpReward: 200, condition: { type: 'habits_completed', value: 100 } },

  // Meydan Okuma
  { id: 'a8', name: 'Meydan Okuyan', description: 'İlk meydan okumana katıl', icon: '🎯', category: 'challenge', rarity: 'common', xpReward: 25, condition: { type: 'challenges_joined', value: 1 } },
  { id: 'a9', name: 'Demir Disiplin', description: '30 meydan okuma günü tamamla', icon: '🛡️', category: 'challenge', rarity: 'rare', xpReward: 200, condition: { type: 'challenge_days', value: 30 } },
  { id: 'a10', name: 'Efsanevi Azim', description: '75 günlük meydan okumayı bitir', icon: '🏆', category: 'challenge', rarity: 'legendary', xpReward: 1000, condition: { type: 'challenge_75_complete', value: 1 } },
  { id: 'a11', name: 'Meydan Okuma Yıkıcı', description: '3 meydan okuma tamamla', icon: '💎', category: 'challenge', rarity: 'epic', xpReward: 500, condition: { type: 'challenges_completed', value: 3 } },

  // Okuma
  { id: 'a12', name: 'Kitap Kurdu', description: '14 gün okuma alışkanlığını tamamla', icon: '📚', category: 'reading', rarity: 'rare', xpReward: 100, condition: { type: 'category_streak', value: 14, category: 'reading' } },
  { id: 'a13', name: 'Kütüphane Kartı', description: '30 gün okuma alışkanlığını tamamla', icon: '📖', category: 'reading', rarity: 'epic', xpReward: 250, condition: { type: 'category_streak', value: 30, category: 'reading' } },

  // Fitness
  { id: 'a14', name: 'Spor Bağımlısı', description: 'Fitness alışkanlıklarını 20 kez tamamla', icon: '🏋️', category: 'fitness', rarity: 'rare', xpReward: 150, condition: { type: 'category_count', value: 20, category: 'fitness' } },
  { id: 'a15', name: 'Canavar Modu', description: 'Fitness alışkanlıklarını 50 kez tamamla', icon: '🦁', category: 'fitness', rarity: 'epic', xpReward: 350, condition: { type: 'category_count', value: 50, category: 'fitness' } },

  // Erken Kalkış
  { id: 'a16', name: 'Gün Doğumu Savaşçısı', description: '10 gün sabah 8\'den önce kalk', icon: '🌅', category: 'consistency', rarity: 'rare', xpReward: 125, condition: { type: 'category_count', value: 10, category: 'sleep' } },

  // Seriler
  { id: 'a17', name: 'Alevde', description: '14 günlük seri', icon: '🔥', category: 'streak', rarity: 'rare', xpReward: 100, condition: { type: 'streak', value: 14 } },
  { id: 'a18', name: 'Yanardağ', description: '60 günlük seri', icon: '🌋', category: 'streak', rarity: 'legendary', xpReward: 750, condition: { type: 'streak', value: 60 } },

  // Kilometre Taşları
  { id: 'a19', name: 'Bronz Çağ', description: 'Gümüş rütbeye ulaş', icon: '🥈', category: 'milestone', rarity: 'common', xpReward: 50, condition: { type: 'rank', value: 'silver' } },
  { id: 'a20', name: 'Altın Çağ', description: 'Altın rütbeye ulaş', icon: '🥇', category: 'milestone', rarity: 'rare', xpReward: 150, condition: { type: 'rank', value: 'gold' } },
  { id: 'a21', name: 'Elmas Eller', description: 'Elmas rütbeye ulaş', icon: '💎', category: 'milestone', rarity: 'epic', xpReward: 400, condition: { type: 'rank', value: 'diamond' } },
  { id: 'a22', name: 'Yaşayan Efsane', description: 'Efsane rütbeye ulaş', icon: '👑', category: 'milestone', rarity: 'legendary', xpReward: 1000, condition: { type: 'rank', value: 'legend' } },

  // Özel
  { id: 'a23', name: 'Gizem Koleksiyoncusu', description: '10 gizem ödülü aç', icon: '🎁', category: 'special', rarity: 'rare', xpReward: 100, condition: { type: 'rewards_opened', value: 10 } },
  { id: 'a24', name: 'Hazine Avcısı', description: 'Efsanevi bir ödül bul', icon: '💰', category: 'special', rarity: 'epic', xpReward: 250, condition: { type: 'legendary_reward', value: 1 } },
  { id: 'a25', name: 'Adanmış', description: 'Uygulamayı 7 gün kullan', icon: '📅', category: 'consistency', rarity: 'common', xpReward: 50, condition: { type: 'login_days', value: 7 } },
];

export const RARITY_COLORS = {
  common: { color: '#a1a1aa', bg: 'rgba(161,161,170,0.15)', label: 'Sıradan' },
  rare: { color: '#3b82f6', bg: 'rgba(59,130,246,0.15)', label: 'Nadir' },
  epic: { color: '#a855f7', bg: 'rgba(168,85,247,0.15)', label: 'Destansı' },
  legendary: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', label: 'Efsanevi' },
};
