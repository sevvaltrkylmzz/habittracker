import { Check, Plus, Minus } from 'lucide-react';
import { getHabitXP } from '../utils/xpCalculator';

export default function HabitCard({ habit, progress, onComplete, onIncrement }) {
  const xp = getHabitXP(habit);
  const isCompleted = progress.completed;

  const handleAction = () => {
    if (habit.completionType === 'boolean') {
      if (!isCompleted) onComplete(habit.id);
    } else {
      onIncrement(habit.id, 1);
    }
  };

  return (
    <div className={`habit-card ${isCompleted ? 'completed' : ''}`}>
      <div className="habit-card-left" onClick={handleAction}>
        <div
          className={`habit-check ${isCompleted ? 'checked' : ''}`}
          style={{ borderColor: habit.color, background: isCompleted ? habit.color : 'transparent' }}
        >
          {isCompleted && <Check size={16} color="#fff" />}
        </div>
        <div className="habit-info">
          <span className={`habit-name ${isCompleted ? 'done' : ''}`}>{habit.icon} {habit.name}</span>
          {habit.completionType !== 'boolean' && (
            <div className="habit-progress-bar-wrap">
              <div className="habit-progress-bar">
                <div
                  className="habit-progress-fill"
                  style={{
                    width: `${progress.percentage}%`,
                    background: habit.color,
                  }}
                />
              </div>
              <span className="habit-progress-text">
                {progress.value}/{progress.target} {habit.unit}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="habit-card-right">
        <span className="habit-xp">+{xp} XP</span>
        {habit.completionType !== 'boolean' && !isCompleted && (
          <div className="habit-counter-btns">
            <button className="habit-counter-btn" onClick={() => onIncrement(habit.id, 1)}>
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
