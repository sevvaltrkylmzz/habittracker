import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ProfileSetupPage from './pages/ProfileSetupPage';
import HomePage from './pages/HomePage';
import HabitCreatePage from './pages/HabitCreatePage';
import ChallengesPage from './pages/ChallengesPage';
import ChallengeDetailPage from './pages/ChallengeDetailPage';
import RewardsPage from './pages/RewardsPage';
import ProfilePage from './pages/ProfilePage';
import StatsPage from './pages/StatsPage';
import SettingsPage from './pages/SettingsPage';
import BottomNav from './components/BottomNav';

// Auth Guard
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem('habittracker_user');
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// Guest Guard
const GuestRoute = ({ children }) => {
  const user = localStorage.getItem('habittracker_user');
  if (user) {
    const profile = localStorage.getItem('habittracker_profile');
    if (profile) return <Navigate to="/home" replace />;
    return <Navigate to="/setup" replace />;
  }
  return children;
};

// Setup Guard - redirect to home if profile exists
const SetupGuard = ({ children }) => {
  const user = localStorage.getItem('habittracker_user');
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// App Layout with Bottom Nav
function AppLayout() {
  const location = useLocation();
  const hideNav = ['/settings', '/habits/new'].some(p => location.pathname.startsWith(p)) ||
    location.pathname.match(/\/habits\/edit\//);

  return (
    <div className="app-layout">
      <div className="app-content">
        <Outlet />
      </div>
      {!hideNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignUpPage /></GuestRoute>} />

        {/* Profile Setup */}
        <Route path="/setup" element={<SetupGuard><ProfileSetupPage /></SetupGuard>} />

        {/* App Routes (with bottom nav) */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/habits/new" element={<HabitCreatePage />} />
          <Route path="/habits/edit/:id" element={<HabitCreatePage />} />
          <Route path="/challenges" element={<ChallengesPage />} />
          <Route path="/challenges/:id" element={<ChallengeDetailPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Default */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
