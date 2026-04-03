import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Zap, Shield, CheckCircle2, AlertTriangle, Trophy } from 'lucide-react';
import ProgressRing from '../components/ProgressRing';
import Toast from '../components/Toast';
import Modal from '../components/Modal';
import { useChallenges } from '../hooks/useChallenges';
import { useGameState } from '../hooks/useGameState';
import { CHALLENGE_CATALOG } from '../data/sampleChallenges';

export default function ChallengeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { activeChallenges, joinChallenge, leaveChallenge, completeChallengeTask, isChallengeTaskCompleted, areAllChallengeTasksDone, recordChallengeDay } = useChallenges();
  const { addXP, recordChallengeJoined, recordChallengeDayCompleted, checkAchievements } = useGameState();

  const challenge = CHALLENGE_CATALOG.find(c => c.id === id);
  const enrollment = activeChallenges.find(c => c.id === id);
  const isActive = !!enrollment;

  const [toast, setToast] = useState({ visible: false, message: '', icon: '✨' });
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  if (!challenge) {
    return <div className="page"><p>Meydan okuma bulunamadı.</p></div>;
  }

  const daysCompleted = enrollment?.completedDays?.length || 0;
  const progress = isActive ? daysCompleted / challenge.duration : 0;

  const handleJoin = () => {
    joinChallenge(challenge.id);
    recordChallengeJoined();
    addXP(15);
    setToast({ visible: true, message: 'Challenge joined! +15 XP', icon: '🎯' });
    checkAchievements();
  };

  const handleLeave = () => {
    leaveChallenge(challenge.id);
    setShowLeaveModal(false);
    setToast({ visible: true, message: 'Meydan okumadan ayrıldın', icon: '👋' });
  };

  const handleTaskComplete = (taskId) => {
    if (isChallengeTaskCompleted(challenge.id, taskId)) return;
    completeChallengeTask(challenge.id, taskId);

    // Check if all tasks done today
    setTimeout(() => {
      if (areAllChallengeTasksDone(challenge.id)) {
        recordChallengeDay(challenge.id);
        recordChallengeDayCompleted();
        addXP(20);
        setToast({ visible: true, message: `Gün tamamlandı! +20 XP 🔥`, icon: '✅' });

        // Check milestones
        const newDay = daysCompleted + 1;
        const milestone = challenge.milestones.find(m => m.day === newDay);
        if (milestone) {
          setTimeout(() => {
            addXP(milestone.xp);
            setToast({ visible: true, message: `Kilometre Taşı: ${milestone.reward}! +${milestone.xp} XP`, icon: milestone.icon });
          }, 1500);
        }
        checkAchievements();
      }
    }, 100);
  };

  return (
    <div className="page challenge-detail-page">
      <Toast {...toast} onHide={() => setToast(t => ({ ...t, visible: false }))} />
      <Modal isOpen={showLeaveModal} onClose={() => setShowLeaveModal(false)} title="Meydan Okumadan Ayrıl?">
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Bu meydan okumadaki tüm ilerlemeniz silinecek. Bu işlem geri alınamaz.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => setShowLeaveModal(false)} style={{ flex: 1 }}>İptal</button>
          <button className="btn-danger" onClick={handleLeave} style={{ flex: 1 }}>Ayrıl</button>
        </div>
      </Modal>

      {/* Header */}
      <div className="challenge-detail-header" style={{ background: challenge.gradient }}>
        <button className="back-btn-light" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <div className="challenge-detail-hero">
          <span className="challenge-detail-emoji">{challenge.emoji}</span>
          <h1 className="challenge-detail-title">{challenge.name}</h1>
          <div className="challenge-detail-meta">
            <span className={`difficulty-badge ${challenge.difficulty}`}>{challenge.difficulty}</span>
            <span className="meta-item"><Clock size={14} /> {challenge.duration} gün</span>
            <span className="meta-item"><Zap size={14} /> {challenge.totalXP} XP</span>
            {challenge.strict && <span className="meta-item"><Shield size={14} /> Katı Kurallar</span>}
          </div>
        </div>
      </div>

      {/* Progress (if active) */}
      {isActive && (
        <div className="challenge-progress-section">
          <ProgressRing progress={progress} size={100} strokeWidth={8} color={challenge.color}>
            <div className="progress-ring-inner">
              <span className="progress-pct" style={{ fontSize: '1.2rem' }}>{daysCompleted}</span>
              <span className="progress-sub">/ {challenge.duration}</span>
            </div>
          </ProgressRing>
          <div className="challenge-progress-info">
            <h3>Gün {daysCompleted} / {challenge.duration}</h3>
            <p className="challenge-progress-motivate">
              {progress < 0.25 ? "Daha yeni başlıyoruz. Güçlü kal!" :
               progress < 0.5 ? "İvme kazanıyorsun. Devam et!" :
               progress < 0.75 ? "Yarıyı geçtin. Şimdi durma!" :
               progress < 1 ? "Neredeyse bitti. Güçlü bitir!" : "Tamamlandı! 🏆"}
            </p>
          </div>
        </div>
      )}

      {/* Description */}
      <div className="challenge-section">
        <h2 className="challenge-section-title">Hakkında</h2>
        <p className="challenge-description">{challenge.description}</p>
      </div>

      {/* Benefits */}
      <div className="challenge-section">
        <h2 className="challenge-section-title">Faydaları</h2>
        <div className="benefits-list">
           {challenge.benefits.map((b, i) => (
            <span key={i} className="benefit-tag">✦ {b}</span>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div className="challenge-section">
        <h2 className="challenge-section-title">Kurallar</h2>
        <ul className="rules-list">
          {challenge.rules.map((r, i) => (
            <li key={i} className="rule-item">{r}</li>
          ))}
        </ul>
      </div>

      {/* Daily Tasks (if active) */}
      {isActive && (
        <div className="challenge-section">
          <h2 className="challenge-section-title">Bugünün Görevleri</h2>
          <div className="challenge-tasks-list">
            {challenge.dailyTasks.map(task => {
              const done = isChallengeTaskCompleted(challenge.id, task.id);
              return (
                <div key={task.id} className={`challenge-task ${done ? 'done' : ''}`} onClick={() => handleTaskComplete(task.id)}>
                  <div className={`task-check ${done ? 'checked' : ''}`} style={{ borderColor: challenge.color, background: done ? challenge.color : 'transparent' }}>
                    {done && <CheckCircle2 size={16} color="#fff" />}
                  </div>
                  <span className="task-icon">{task.icon}</span>
                  <span className={`task-name ${done ? 'completed' : ''}`}>{task.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Milestones */}
      <div className="challenge-section">
        <h2 className="challenge-section-title">Kilometre Taşları</h2>
        <div className="milestones-list">
          {challenge.milestones.map(m => {
            const reached = enrollment?.milestonesReached?.includes(m.day);
            return (
              <div key={m.day} className={`milestone-item ${reached ? 'reached' : ''}`}>
                <span className="milestone-icon">{reached ? m.icon : '🔒'}</span>
                <div className="milestone-info">
                  <span className="milestone-name">{m.reward}</span>
                  <span className="milestone-meta">Gün {m.day} · +{m.xp} XP</span>
                </div>
                {reached && <Trophy size={16} className="milestone-check" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="challenge-actions">
        {!isActive ? (
          <button className="btn-primary" onClick={handleJoin} style={{ background: challenge.color }}>
            🚀 Meydan Okumaya Katıl
          </button>
        ) : (
          <button className="btn-secondary btn-leave" onClick={() => setShowLeaveModal(true)}>
            <AlertTriangle size={16} /> Meydan Okumadan Ayrıl
          </button>
        )}
      </div>
    </div>
  );
}
