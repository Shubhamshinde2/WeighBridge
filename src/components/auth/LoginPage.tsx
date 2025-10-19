import React, { useState, useEffect } from 'react';
import { Scale, User, Lock, Eye, EyeOff, Truck, Shield } from 'lucide-react';
import { LoginCredentials } from '../../types/auth';
import './LoginPage.css';

interface LoginPageProps {
  onLogin: (credentials: LoginCredentials) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, isLoading = false, error }) => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: 'shubham',
    password: 'Shubham@123',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [inputFocus, setInputFocus] = useState<{ [key: string]: boolean }>({});
  const [isFormValid, setIsFormValid] = useState(true);

  // Auto-focus username field on mount and check form validity
  useEffect(() => {
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
      setTimeout(() => usernameInput.focus(), 500);
    }
    setIsFormValid(credentials.username.length > 0 && credentials.password.length > 0);
  }, [credentials.username, credentials.password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentials.username || !credentials.password) return;
    
    try {
      await onLogin(credentials);
    } catch (err) {
      // Error handling is managed by parent component
    }
  };

  const handleInputChange = (field: keyof LoginCredentials, value: string | boolean) => {
    setCredentials(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInputFocus = (field: string, focused: boolean) => {
    setInputFocus(prev => ({
      ...prev,
      [field]: focused
    }));
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-overlay"></div>
        <div className="background-icons">
          <Truck className="bg-icon bg-icon-1" />
          <Scale className="bg-icon bg-icon-2" />
          <Shield className="bg-icon bg-icon-3" />
        </div>
      </div>
      
      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <div className="logo-container">
              <Scale className="logo-icon" />
              <div className="logo-text">
                <h1>WeighBridge</h1>
                <span>Management System</span>
              </div>
            </div>
            <p className="login-subtitle">
              Secure access to vehicle weighing operations
            </p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <div className={`input-container ${inputFocus.username ? 'focused' : ''}`}>
                <User className="input-icon" />
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={credentials.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  onFocus={() => handleInputFocus('username', true)}
                  onBlur={() => handleInputFocus('username', false)}
                  disabled={isLoading}
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className={`input-container ${inputFocus.password ? 'focused' : ''}`}>
                <Lock className="input-icon" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={credentials.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  onFocus={() => handleInputFocus('password', true)}
                  onBlur={() => handleInputFocus('password', false)}
                  disabled={isLoading}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={credentials.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  disabled={isLoading}
                />
                <span className="checkmark"></span>
                <span className="checkbox-text">Keep me signed in</span>
              </label>
              
              <a href="#" className="forgot-password" onClick={(e) => e.preventDefault()}>
                🔒 Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className={`login-button ${isLoading ? 'loading' : ''} ${!isFormValid ? 'disabled' : ''}`}
              disabled={isLoading || !isFormValid}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Shield size={20} />
                  <span>Access Dashboard</span>
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <div className="system-info">
              <p>Weighbridge Management System v2.0</p>
              <p>© 2024 Develop by Shubham Shinde.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
