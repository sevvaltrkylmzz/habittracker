import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ProfilePage from './pages/ProfilePage';

// Simple Auth Guard
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem('habittracker_user');
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Simple Guest Guard (redirect logged in users to profile)
const GuestRoute = ({ children }) => {
  const user = localStorage.getItem('habittracker_user');
  if (user) {
    return <Navigate to="/profile" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        } />
        <Route path="/signup" element={
          <GuestRoute>
            <SignUpPage />
          </GuestRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
        {/* Default route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
