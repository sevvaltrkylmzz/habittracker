import { useNavigate } from 'react-router-dom';
import { Plus, Zap } from 'lucide-react';
import ChallengeCard from '../components/ChallengeCard';
import EmptyState from '../components/EmptyState';
import { useChallenges } from '../hooks/useChallenges';
import { CHALLENGE_CATALOG } from '../data/sampleChallenges';

export default function ChallengesPage() {
  const navigate = useNavigate();
  const { activeChallenges, completedChallenges } = useChallenges();

  const activeIds = activeChallenges.map(c => c.id);
  const completedIds = completedChallenges.map(c => c.id);
  const availableChallenges = CHALLENGE_CATALOG.filter(c => !activeIds.includes(c.id) && !completedIds.includes(c.id));

  return (
    <div className="page challenges-page">
      <div className="page-header-simple">
        <h1 className="page-title-main">Meydan Okumalar</h1>
        <p className="page-subtitle">Sınırlarını zorla. Disiplin inşa et.</p>
      </div>

      {/* Active Challenges */}
      {activeChallenges.length > 0 && (
        <>
          <div className="section-header">
            <h2 className="section-title"><Zap size={18} /> Aktif</h2>
            <span className="section-count">{activeChallenges.length}</span>
          </div>
          <div className="challenges-grid">
            {activeChallenges.map(enrollment => {
              const challenge = CHALLENGE_CATALOG.find(c => c.id === enrollment.id);
              if (!challenge) return null;
              return (
                <ChallengeCard
                  key={enrollment.id}
                  challenge={challenge}
                  enrollment={enrollment}
                  onClick={() => navigate(`/challenges/${challenge.id}`)}
                />
              );
            })}
          </div>
        </>
      )}

      {/* Completed */}
      {completedChallenges.length > 0 && (
        <div className="section-header">
          <h2 className="section-title">🏆 Tamamlanan</h2>
          <span className="section-count">{completedChallenges.length}</span>
        </div>
      )}

      {/* Browse Challenges */}
      <div className="section-header">
        <h2 className="section-title">Meydan Okumalara Göz At</h2>
        <span className="section-count">{availableChallenges.length}</span>
      </div>

      {availableChallenges.length === 0 ? (
        <EmptyState
          icon="🎯"
          title="Hepsine katıldın!"
          message="Tüm meydan okumaları keşfettin. Yakında yenileri eklenecek!"
        />
      ) : (
        <div className="challenges-grid">
          {availableChallenges.map(challenge => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              onClick={() => navigate(`/challenges/${challenge.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
