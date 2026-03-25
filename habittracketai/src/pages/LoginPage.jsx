import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Mock authentication - just save to localStorage and navigate
    const mockUser = {
      email,
      id: Math.random().toString(36).substring(7)
    };
    
    localStorage.setItem('habittracker_user', JSON.stringify(mockUser));
    
    // Check if profile is complete
    const profile = localStorage.getItem('habittracker_profile');
    if (!profile) {
      navigate('/profile');
    } else {
      // Future: navigate to dashboard
      // For now, testing ends at profile
      navigate('/profile'); 
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <div className="form-header">
          <h1>Welcome Back</h1>
          <p>Log in to track your daily progress</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="error-message"><span>⚠</span> {error}</div>}

          <button type="submit" className="btn-primary">
            <LogIn size={20} />
            Sign In
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
