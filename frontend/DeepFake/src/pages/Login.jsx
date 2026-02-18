import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Login.css";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@") || password.length < 8) {
      alert("Enter valid email and password (min 8 characters)");
      return;
    }

    navigate("/home");
  };

  return (
    <>
      <Navbar />

      <div className="login-wrapper">
        <div className="login-header">
          <div className="login-icon">🛡️</div>
          <h1>Welcome Back</h1>
          <p>Sign in to access deepfake detection</p>
        </div>

        <div className="login-card">
          <form onSubmit={handleSubmit}>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="login-options">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <span className="forgot">Forgot password?</span>
            </div>

            <button type="submit" className="login-btn">
              Sign In
            </button>

            <div className="divider">
              <span>Or continue with</span>
            </div>

            <div className="social-buttons">
              <button type="button" className="social-btn">
                Google
              </button>
              <button type="button" className="social-btn">
                GitHub
              </button>
            </div>

            <p className="signup-text">
              Don't have an account? <span>Sign up</span>
            </p>

          </form>
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default Login;

