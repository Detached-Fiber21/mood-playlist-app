import { signInWithGoogle } from "../services/firebase";
import "./Login.css";

function Login() {
  async function handleLogin() {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error("Login failed:", err);
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome to MoodTunes 🎵</h2>
        <p>Sign in to save your favourite playlists</p>
        <button className="google-btn" onClick={handleLogin}>
          <span className="google-icon">🌐</span>
          Sign in with Google
        </button>
      </div>
    </div>
  );
}

export default Login;