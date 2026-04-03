import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Sparkles } from 'lucide-react';

const EMOJI_AVATARS = ['😎', '🎨', '🚀', '🌟', '🦊', '🎸', '🎮', '🪴', '📚', '⚡', '☕', '🧘'];
const HOBBY_TAGS = ['Fitness', 'Reading', 'Gaming', 'Cooking', 'Music', 'Art', 'Coding', 'Photography', 'Travel', 'Gardening', 'Yoga', 'Writing'];

export default function ProfileSetupPage() {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(EMOJI_AVATARS[0]);
  const [selectedHobbies, setSelectedHobbies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('habittracker_user');
    if (userData) {
      const parsed = JSON.parse(userData);
      if (parsed.name) setName(parsed.name);
    }
    const existing = localStorage.getItem('habittracker_profile');
    if (existing) {
      const p = JSON.parse(existing);
      if (p.name) setName(p.name);
      if (p.avatar) setAvatar(p.avatar);
      if (p.hobbies) setSelectedHobbies(p.hobbies);
    }
  }, []);

  const toggleHobby = (hobby) => {
    if (selectedHobbies.includes(hobby)) {
      setSelectedHobbies(selectedHobbies.filter(h => h !== hobby));
    } else {
      if (selectedHobbies.length < 5) {
        setSelectedHobbies([...selectedHobbies, hobby]);
      }
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const profileData = {
      name: name.trim(),
      avatar,
      hobbies: selectedHobbies,
      completedSetup: true,
    };

    localStorage.setItem('habittracker_profile', JSON.stringify(profileData));

    // Initialize game state if first time
    const gs = localStorage.getItem('ht_game_state');
    if (!gs) {
      localStorage.setItem('ht_game_state', JSON.stringify({
        xp: 0,
        totalHabitsCompleted: 0,
        totalHabitsCreated: 0,
        perfectDays: 0,
        challengesJoined: 0,
        challengesCompleted: 0,
        challengeDaysCompleted: 0,
        rewardsOpened: 0,
        hasLegendaryReward: false,
        loginDays: [],
        completionDays: [],
        unlockedAchievements: [],
        equippedBadge: null,
        equippedTitle: null,
        equippedFrame: null,
        lastLoginDate: null,
        longestStreak: 0,
      }));
    }

    navigate('/home');
  };

  const hasExistingProfile = !!localStorage.getItem('habittracker_profile');

  return (
    <div className="auth-container">
      <div className="glass-card profile-card">
        {hasExistingProfile && (
          <button className="back-btn-setup" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </button>
        )}
        <div className="form-header">
          <h1>{hasExistingProfile ? 'Profili Düzenle' : 'Profilini Oluştur'}</h1>
          <p>{hasExistingProfile ? 'Bilgilerini güncelle' : 'Deneyimini kişiselleştir'}</p>
        </div>

        <form onSubmit={handleSaveProfile}>
          <div className="avatar-section">
            <div className="current-avatar">{avatar}</div>
            <p className="section-label">Bir Avatar Seç</p>
            <div className="emoji-grid">
              {EMOJI_AVATARS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  className={`emoji-btn ${avatar === emoji ? 'selected' : ''}`}
                  onClick={() => setAvatar(emoji)}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="name">Görünen Ad</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input
                type="text"
                id="name"
                className="form-input icon-padded"
                placeholder="Sana ne diyelim?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="hobbies-section">
            <div className="hobbies-header">
              <label>Hobilerini Seç — (maks 5)</label>
              <span className="hobby-count">{selectedHobbies.length}/5</span>
            </div>
            <div className="tags-container">
              {HOBBY_TAGS.map((hobby) => (
                <button
                  key={hobby}
                  type="button"
                  className={`hobby-tag ${selectedHobbies.includes(hobby) ? 'selected' : ''}`}
                  onClick={() => toggleHobby(hobby)}
                  disabled={!selectedHobbies.includes(hobby) && selectedHobbies.length >= 5}
                >
                  {hobby}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary">
            <Sparkles size={20} />
            {hasExistingProfile ? 'Değişiklikleri Kaydet' : 'Yolculuğuna Başla'}
          </button>
        </form>
      </div>
    </div>
  );
}
