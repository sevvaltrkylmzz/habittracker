export default function XPBar({ xpProgress }) {
  const { rank, nextRank, progress, xpInRank, xpNeeded } = xpProgress;

  return (
    <div className="xp-bar-container">
      <div className="xp-bar-header">
        <div className="xp-rank-badge" style={{ borderColor: rank.color }}>
          <span className="xp-rank-icon">{rank.icon}</span>
          <span className="xp-rank-name" style={{ color: rank.color }}>{rank.name}</span>
        </div>
        {nextRank && (
          <span className="xp-bar-label">{xpInRank} / {xpNeeded} XP</span>
        )}
      </div>
      <div className="xp-bar-track">
        <div
          className="xp-bar-fill"
          style={{
            width: `${Math.min(progress * 100, 100)}%`,
            background: `linear-gradient(90deg, ${rank.color}, ${nextRank?.color || rank.color})`,
          }}
        />
      </div>
      {nextRank && (
        <div className="xp-bar-footer">
          <span className="xp-next-rank">{nextRank.icon} {nextRank.name} rütbesine {xpNeeded - xpInRank} XP</span>
        </div>
      )}
    </div>
  );
}
