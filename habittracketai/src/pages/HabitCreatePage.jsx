import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useHabits } from '../hooks/useHabits';
import { useGameState } from '../hooks/useGameState';
import { HABIT_CATEGORIES, DIFFICULTY_LEVELS } from '../data/sampleHabits';

const ICONS = ['📖', '🏋️', '💧', '🧘', '⏰', '✍️', '🏃', '🥗', '😴', '🎯', '📵', '🎨', '🧠', '☕', '🚀', '💪', '🌅', '🎸'];
const COLORS = ['#ef4444', '#f59e0b', '#22c55e', '#06b6d4', '#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#a855f7', '#84cc16'];

export default function HabitCreatePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { habits, addHabit, updateHabit } = useHabits();
  const { recordHabitCreated } = useGameState();

  const editingHabit = id ? habits.find(h => h.id === id) : null;

  const [name, setName] = useState(editingHabit?.name || '');
  const [category, setCategory] = useState(editingHabit?.category || 'fitness');
  const [icon, setIcon] = useState(editingHabit?.icon || '🎯');
  const [color, setColor] = useState(editingHabit?.color || '#6366f1');
  const [completionType, setCompletionType] = useState(editingHabit?.completionType || 'boolean');
  const [target, setTarget] = useState(editingHabit?.target || 1);
  const [unit, setUnit] = useState(editingHabit?.unit || '');
  const [difficulty, setDifficulty] = useState(editingHabit?.difficulty || 'easy');
  const [reminderTime, setReminderTime] = useState(editingHabit?.reminderTime || '09:00');

  const baseXP = difficulty === 'easy' ? 15 : difficulty === 'medium' ? 25 : difficulty === 'hard' ? 35 : 50;

  const handleSave = () => {
    if (!name.trim()) return;

    const habitData = {
      name: name.trim(),
      category,
      icon,
      color,
      completionType,
      target: completionType === 'boolean' ? 1 : parseInt(target) || 1,
      unit: completionType === 'boolean' ? '' : unit,
      difficulty,
      baseXP,
      reminderTime,
    };

    if (editingHabit) {
      updateHabit(editingHabit.id, habitData);
    } else {
      addHabit(habitData);
      recordHabitCreated();
    }
    navigate('/home');
  };

  return (
    <div className="page habit-create-page">
      <div className="page-top-bar">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <h1 className="page-title">{editingHabit ? 'Alışkanlık Düzenle' : 'Alışkanlık Oluştur'}</h1>
        <div style={{ width: 40 }} />
      </div>

      <div className="form-section">
        {/* Name */}
        <div className="form-group">
          <label>Alışkanlık Adı</label>
          <input
            type="text"
            className="form-input"
            placeholder="örn. Sabah Antrenmanı"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        {/* Icon Picker */}
        <div className="form-group">
          <label>İkon</label>
          <div className="picker-grid">
            {ICONS.map(e => (
              <button key={e} className={`picker-item ${icon === e ? 'selected' : ''}`} onClick={() => setIcon(e)} style={icon === e ? { borderColor: color } : {}}>
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div className="form-group">
          <label>Renk</label>
          <div className="picker-grid color-picker">
            {COLORS.map(c => (
              <button key={c} className={`color-item ${color === c ? 'selected' : ''}`} onClick={() => setColor(c)} style={{ background: c }}>
                {color === c && '✓'}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Kategori</label>
          <div className="category-chips">
            {HABIT_CATEGORIES.map(cat => (
              <button key={cat.id} className={`category-chip ${category === cat.id ? 'selected' : ''}`} onClick={() => setCategory(cat.id)} style={category === cat.id ? { background: cat.color + '33', borderColor: cat.color } : {}}>
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Completion Type */}
        <div className="form-group">
          <label>Takip Tipi</label>
          <div className="type-selector">
            {[
              { id: 'boolean', label: 'Evet / Hayır', desc: 'Yaptın mı?' },
              { id: 'count', label: 'Sayı', desc: 'Kaç kere?' },
              { id: 'duration', label: 'Süre', desc: 'Ne kadar süre?' },
            ].map(t => (
              <button key={t.id} className={`type-option ${completionType === t.id ? 'selected' : ''}`} onClick={() => setCompletionType(t.id)}>
                <span className="type-label">{t.label}</span>
                <span className="type-desc">{t.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Target (for count/duration) */}
        {completionType !== 'boolean' && (
          <div className="form-group-row">
            <div className="form-group" style={{ flex: 1 }}>
              <label>Hedef</label>
              <input type="number" className="form-input" value={target} onChange={e => setTarget(e.target.value)} min="1" />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Birim</label>
              <input type="text" className="form-input" placeholder={completionType === 'duration' ? 'dakika' : 'kere'} value={unit} onChange={e => setUnit(e.target.value)} />
            </div>
          </div>
        )}

        {/* Difficulty */}
        <div className="form-group">
          <label>Zorluk</label>
          <div className="difficulty-selector">
            {DIFFICULTY_LEVELS.map(d => (
              <button key={d.id} className={`difficulty-option ${difficulty === d.id ? 'selected' : ''}`} onClick={() => setDifficulty(d.id)} style={difficulty === d.id ? { borderColor: d.color, color: d.color } : {}}>
                {d.name}
              </button>
            ))}
          </div>
        </div>

        {/* Reminder */}
        <div className="form-group">
          <label>Hatırlatıcı Saati</label>
          <input type="time" className="form-input" value={reminderTime} onChange={e => setReminderTime(e.target.value)} />
        </div>

        {/* XP Preview */}
        <div className="xp-preview">
          <span className="xp-preview-label">Tamamlama başına XP:</span>
          <span className="xp-preview-value">⚡ {baseXP} XP</span>
        </div>

        <button className="btn-primary save-btn" onClick={handleSave} disabled={!name.trim()}>
          <Save size={20} />
          {editingHabit ? 'Alışkanlığı Güncelle' : 'Alışkanlık Oluştur'}
        </button>
      </div>
    </div>
  );
}
