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
      setError('Lütfen tüm alanları doldur');
      return;
    }

    // Mock authentication - just save to localStorage and navigate
    const mockUser = {
      email,
      id: Math.random().toString(36).substring(7)
    };
    
    localStorage.setItem('habittracker_user', JSON.stringify(mockUser));
    
    const profile = localStorage.getItem('habittracker_profile');
    if (!profile) {
      navigate('/setup');
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card">
        <div className="form-header">
          <h1>Tekrar Hoş Geldin</h1>
          <p>Günlük ilerlemeni takip etmek için giriş yap</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">E-posta</label>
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
            <label htmlFor="password">Şifre</label>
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
            Giriş Yap
          </button>
        </form>

        <div className="auth-footer">
          Hesabın yok mu? <Link to="/signup">Kayıt ol</Link>
        </div>
      </div>
    </div>
  );
}
