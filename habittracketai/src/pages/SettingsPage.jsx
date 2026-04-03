import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Palette, Clock, Trash2, LogOut, Moon, Sun } from 'lucide-react';
import Modal from '../components/Modal';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [habitReminders, setHabitReminders] = useState(true);
  const [streakAlerts, setStreakAlerts] = useState(true);
  const [timeFormat, setTimeFormat] = useState('24h');
  const [showClearModal, setShowClearModal] = useState(false);

  const handleClearData = () => {
    const keys = ['ht_game_state', 'ht_habits', 'ht_completions', 'ht_active_challenges', 'ht_challenge_progress', 'ht_completed_challenges', 'ht_inventory', 'ht_reward_history', 'ht_last_claim_date', 'habittracker_profile'];
    keys.forEach(k => localStorage.removeItem(k));
    setShowClearModal(false);
    navigate('/setup');
  };

  const handleLogout = () => {
    localStorage.removeItem('habittracker_user');
    navigate('/login');
  };

  return (
    <div className="page settings-page">
      <div className="page-top-bar">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="page-title">Ayarlar</h1>
        <div style={{ width: 40 }} />
      </div>

      <Modal isOpen={showClearModal} onClose={() => setShowClearModal(false)} title="Tüm Verileri Temizle?">
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Bu işlem tüm alışkanlıklarını, ilerlemeni, meydan okumalarını, ödüllerini ve başarılarını silecek. Bu işlem geri alınamaz.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => setShowClearModal(false)} style={{ flex: 1 }}>İptal</button>
          <button className="btn-danger" onClick={handleClearData} style={{ flex: 1 }}>Her Şeyi Temizle</button>
        </div>
      </Modal>

      {/* Notifications */}
      <div className="settings-section">
        <h2 className="settings-section-title"><Bell size={18} /> Bildirimler</h2>
        <div className="settings-group">
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-name">Uygulama Bildirimleri</span>
              <span className="setting-desc">Hatırlatıcılar ve güncellemeler al</span>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} />
              <span className="toggle-slider" />
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-name">Alışkanlık Hatırlatıcıları</span>
              <span className="setting-desc">Alışkanlıkları tamamlamam için beni uyar</span>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={habitReminders} onChange={() => setHabitReminders(!habitReminders)} />
              <span className="toggle-slider" />
            </label>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-name">Seri Uyarıları</span>
              <span className="setting-desc">Serim risk altındayken beni uyar</span>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={streakAlerts} onChange={() => setStreakAlerts(!streakAlerts)} />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="settings-section">
        <h2 className="settings-section-title"><Palette size={18} /> Görünüm</h2>
        <div className="settings-group">
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-name">Tema</span>
              <span className="setting-desc">Karanlık mod etkin</span>
            </div>
            <div className="theme-toggle-display">
              <Moon size={16} /> Karanlık
            </div>
          </div>
        </div>
      </div>

      {/* Time */}
      <div className="settings-section">
        <h2 className="settings-section-title"><Clock size={18} /> Zaman</h2>
        <div className="settings-group">
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-name">Zaman Formatı</span>
            </div>
            <div className="time-format-toggle">
              <button className={`time-btn ${timeFormat === '12h' ? 'active' : ''}`} onClick={() => setTimeFormat('12h')}>12h</button>
              <button className={`time-btn ${timeFormat === '24h' ? 'active' : ''}`} onClick={() => setTimeFormat('24h')}>24h</button>
            </div>
          </div>
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-name">Günlük Sıfırlanma</span>
              <span className="setting-desc">Yeni gün gece yarısı başlar</span>
            </div>
            <span className="setting-value">00:00</span>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-section danger">
        <h2 className="settings-section-title"><Trash2 size={18} /> Veri</h2>
        <div className="settings-group">
          <button className="setting-row clickable danger-row" onClick={() => setShowClearModal(true)}>
            <div className="setting-info">
              <span className="setting-name" style={{ color: '#ef4444' }}>Tüm Verileri Temizle</span>
              <span className="setting-desc">Tüm ilerlemeyi sil ve baştan başla</span>
            </div>
          </button>
          <button className="setting-row clickable" onClick={handleLogout}>
            <div className="setting-info">
              <span className="setting-name">Çıkış Yap</span>
              <span className="setting-desc">Hesabından çıkış yap</span>
            </div>
            <LogOut size={18} />
          </button>
        </div>
      </div>

      <p className="settings-footer">HabitTracker v1.0 — Efsaneni inşa et.</p>
    </div>
  );
}
