import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-container">

      <div className="logo-symbol">✓</div>

      <h1>Welcome to Attendix</h1>

      <p className="subtitle">
        Login to manage your attendance
      </p>

      <form onSubmit={handleLogin}>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="options">
          <label className="remember">
            <input type="checkbox" />
            Remember me
          </label>

          <a href="#" className="forgot">Forgot Password?</a>
        </div>

        <button type="submit" className="login-submit">
          Login
        </button>

      </form>

      <p className="signup">
        Don't have an account? <a href="#">Create Account</a>
      </p>

      <Link to="/" className="back">
        ← Back to Home
      </Link>

    </div>
  );
}

export default Login;