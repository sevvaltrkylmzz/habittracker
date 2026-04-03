import { NavLink, useLocation } from 'react-router-dom';
import { Home, Target, Gift, User, BarChart2 } from 'lucide-react';

const tabs = [
  { path: '/home', label: 'Ana Sayfa', Icon: Home },
  { path: '/challenges', label: 'Görevler', Icon: Target },
  { path: '/rewards', label: 'Ödüller', Icon: Gift },
  { path: '/stats', label: 'İstatistik', Icon: BarChart2 },
  { path: '/profile', label: 'Profil', Icon: User },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      {tabs.map(({ path, label, Icon }) => {
        const isActive = location.pathname.startsWith(path);
        return (
          <NavLink
            key={path}
            to={path}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="bottom-nav-icon-wrap">
              <Icon size={22} />
              {isActive && <div className="bottom-nav-glow" />}
            </div>
            <span className="bottom-nav-label">{label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
