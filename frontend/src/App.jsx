import { useState } from "react";
import "./App.css";
import { loginUser, registerUser } from "./api";

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [username, setUsername] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  const [message, setMessage] = useState("");

  // LOGIN
  const handleLogin = async () => {
    setMessage("");

    if (!email || !password) {
      setMessage("Email and password are required");
      return;
    }

    try {
      const data = await loginUser({
        email: email,
        password: password,
      });

      console.log("Login response:", data);

      // Backend returns token after successful login
      if (data.token) {
        localStorage.setItem("token", data.token);

        // Move to dashboard
        setLoggedIn(true);

        setMessage("");
      } else {
        setMessage("Login failed. Token not received.");
      }
    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        error.response?.data?.message || "Invalid credentials"
      );
    }
  };

  // REGISTER
  const handleRegister = async () => {
    setMessage("");

    if (!username || !registerEmail || !registerPassword) {
      setMessage("All fields are required");
      return;
    }

    try {
      const data = await registerUser({
        username: username,
        email: registerEmail,
        password: registerPassword,
      });

      console.log("Register response:", data);

      setMessage("Registration successful! Please login.");

      // Go to login page
      setShowLogin(true);

      // Clear fields
      setUsername("");
      setRegisterEmail("");
      setRegisterPassword("");
    } catch (error) {
      console.error("Register error:", error);

      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");

    setLoggedIn(false);
    setEmail("");
    setPassword("");
  };

  // =========================
  // DASHBOARD
  // =========================
  if (loggedIn) {
    return (
      <div className="app">
        <nav className="navbar">
          <h1>BlogApp</h1>

          <button onClick={handleLogout}>
            Logout
          </button>
        </nav>

        <main className="container">
          <div className="dashboard">
            <h2>Welcome to BlogApp 🎉</h2>

            <p>You have successfully logged in.</p>

            <div className="dashboard-cards">

              <div className="dashboard-card">
                <h3>📝 Create Blog</h3>
                <p>
                  Write and publish your own blog posts.
                </p>
                <button className="primary">
                  Create Blog
                </button>
              </div>

              <div className="dashboard-card">
                <h3>📚 My Blogs</h3>
                <p>
                  View and manage your blog posts.
                </p>
                <button className="primary">
                  My Blogs
                </button>
              </div>

              <div className="dashboard-card">
                <h3>👤 Profile</h3>
                <p>
                  View your account information.
                </p>
                <button className="primary">
                  Profile
                </button>
              </div>

            </div>
          </div>
        </main>
      </div>
    );
  }

  // =========================
  // LOGIN / REGISTER
  // =========================

  return (
    <div className="app">

      <nav className="navbar">
        <h1>BlogApp</h1>

        <div className="nav-buttons">

          <button onClick={() => {
            setShowLogin(true);
            setMessage("");
          }}>
            Login
          </button>

          <button onClick={() => {
            setShowLogin(false);
            setMessage("");
          }}>
            Register
          </button>

        </div>
      </nav>

      <main className="container">

        {showLogin ? (

          // =====================
          // LOGIN
          // =====================

          <div className="card">

            <h2>Welcome Back 👋</h2>

            <p>Login to your account</p>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="primary"
              onClick={handleLogin}
            >
              Login
            </button>

            {message && (
              <p className="message">
                {message}
              </p>
            )}

            <p>
              Don't have an account?{" "}
              <span
                onClick={() => {
                  setShowLogin(false);
                  setMessage("");
                }}
                style={{
                  cursor: "pointer",
                  color: "#4f46e5",
                  fontWeight: "bold"
                }}
              >
                Register
              </span>
            </p>

          </div>

        ) : (

          // =====================
          // REGISTER
          // =====================

          <div className="card">

            <h2>Create Account ✨</h2>

            <p>Join our blogging community</p>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={registerEmail}
              onChange={(e) =>
                setRegisterEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={registerPassword}
              onChange={(e) =>
                setRegisterPassword(e.target.value)
              }
            />

            <button
              className="primary"
              onClick={handleRegister}
            >
              Register
            </button>

            {message && (
              <p className="message">
                {message}
              </p>
            )}

            <p>
              Already have an account?{" "}
              <span
                onClick={() => {
                  setShowLogin(true);
                  setMessage("");
                }}
                style={{
                  cursor: "pointer",
                  color: "#4f46e5",
                  fontWeight: "bold"
                }}
              >
                Login
              </span>
            </p>

          </div>

        )}

      </main>

    </div>
  );
}

export default App;