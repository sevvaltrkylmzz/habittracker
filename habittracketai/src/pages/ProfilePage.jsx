import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, User, Sparkles } from 'lucide-react';
import './ProfilePage.css';

const EMOJI_AVATARS = ['😎', '🎨', '🚀', '🌟', '🦊', '🎸', '🎮', '🪴', '📚', '⚡', '☕', '🧘'];
const HOBBY_TAGS = ['Fitness', 'Reading', 'Gaming', 'Cooking', 'Music', 'Art', 'Coding', 'Photography', 'Travel', 'Gardening', 'Yoga', 'Writing'];

export default function ProfilePage() {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(EMOJI_AVATARS[0]);
  const [selectedHobbies, setSelectedHobbies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Pre-fill name if available
    const userData = localStorage.getItem('habittracker_user');
    if (userData) {
      const parsed = JSON.parse(userData);
      if (parsed.name) setName(parsed.name);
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
      name,
      avatar,
      hobbies: selectedHobbies,
      completedSetup: true
    };
    
    localStorage.setItem('habittracker_profile', JSON.stringify(profileData));
    
    // In a real app we'd navigate to Dashboard here, but for phase 1 we'll just show success
    alert('Profile saved successfully! Ready for the next phase.');
  };

  return (
    <div className="auth-container">
      <div className="glass-card profile-card">
        <div className="form-header">
          <h1>Setup Your Profile</h1>
          <p>Personalize your experience</p>
        </div>

        <form onSubmit={handleSaveProfile}>
          <div className="avatar-section">
            <div className="current-avatar">{avatar}</div>
            <p className="section-label">Choose an Avatar</p>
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
            <label htmlFor="name">Display Name</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input
                type="text"
                id="name"
                className="form-input icon-padded"
                placeholder="What should we call you?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="hobbies-section">
            <div className="hobbies-header">
              <label>Select Hobbies - (max 5)</label>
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
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  );
}
