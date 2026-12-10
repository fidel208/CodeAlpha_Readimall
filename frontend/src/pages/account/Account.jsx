import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import "./Account.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

function Account() {
  const {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    refreshUser,
    googleLoginUrl,
  } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [profileName, setProfileName] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    const authStatus = searchParams.get("auth");
    if (authStatus === "success") {
      refreshUser().then(() => {
        showToast("Signed in with Google", "success");
      });
      setSearchParams({});
    } else if (authStatus === "error") {
      showToast("Google sign-in failed. Please try again.", "error");
      setSearchParams({});
    }
  }, [searchParams, refreshUser, showToast, setSearchParams]);

  useEffect(() => {
    if (user?.name) {
      setProfileName(user.name);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(email, password);
        showToast("Welcome back to Readimall", "success");
      } else {
        await register(name, email, password);
        showToast("Account created successfully", "success");
      }
      const redirect = searchParams.get("redirect");
      if (redirect) navigate(redirect);
    } catch (err) {
      showToast(err.message || "Authentication failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile(profileName);
      showToast("Profile updated", "success");
    } catch (err) {
      showToast(err.message || "Could not update profile", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      showToast("Signed out", "info");
    } catch {
      showToast("Could not sign out", "error");
    }
  };

  return (
    <>
      <Header />
      <main className="account-page container">
        {loading ? (
          <div className="account-loading">
            <span className="material-symbols-outlined">hourglass_empty</span>
            <p>Checking your session...</p>
          </div>
        ) : !user ? (
          <div className="auth-card">
            <div className="auth-card-head">
              <h1>
                {mode === "login"
                  ? "Sign in to Readimall"
                  : "Create an Account"}
              </h1>
              <p>
                {mode === "login"
                  ? "Access your cart, order history, and saved novels."
                  : "Join Readimall for faster checkout and order tracking."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                type="button"
                className={mode === "login" ? "active" : ""}
                onClick={() => setMode("login")}
              >
                Sign In
              </button>
              <button
                type="button"
                className={mode === "register" ? "active" : ""}
                onClick={() => setMode("register")}
              >
                Create Account
              </button>
            </div>

            <a href={googleLoginUrl} className="google-auth-btn">
              <i className="fa-brands fa-google"></i>
              <span>Continue with Google</span>
            </a>

            <div className="auth-divider">
              <span>or with email</span>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {mode === "register" && (
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    required
                    minLength={2}
                  />
                </label>
              )}

              <label>
                <span>Email Address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                <span>Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                />
              </label>

              <button
                type="submit"
                className="btn-primary auth-submit"
                disabled={submitting}
              >
                <span className="material-symbols-outlined">
                  {mode === "login" ? "login" : "person_add"}
                </span>
                <span>
                  {submitting
                    ? "Please wait..."
                    : mode === "login"
                      ? "Sign In"
                      : "Create Account"}
                </span>
              </button>
            </form>
          </div>
        ) : (
          <div className="profile-layout">
            <section className="profile-card">
              <div className="profile-top">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="profile-avatar-img"
                  />
                ) : (
                  <div className="profile-avatar-fallback">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <h1>{user.name}</h1>
                  <p>{user.email}</p>
                  <span className="auth-provider-badge">
                    {user.hasGoogle ? (
                      <>
                        <i className="fa-brands fa-google"></i>
                        <span>Google Connected</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined">mail</span>
                        <span>Email Account</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              <form className="profile-form" onSubmit={handleProfileSave}>
                <h2>Account Details</h2>
                <label>
                  <span>Display Name</span>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    required
                    minLength={2}
                  />
                </label>
                <div className="profile-actions">
                  <button
                    type="submit"
                    className="btn-secondary"
                    disabled={savingProfile}
                  >
                    <span className="material-symbols-outlined">save</span>
                    <span>{savingProfile ? "Saving..." : "Save Changes"}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={handleLogout}
                  >
                    <span className="material-symbols-outlined">logout</span>
                    <span>Sign Out</span>
                  </button>
                </div>
              </form>
            </section>

            <aside className="profile-shortcuts">
              <h2>Quick Links</h2>
              <Link to="/orders" className="shortcut-item">
                <span className="material-symbols-outlined">receipt_long</span>
                <div>
                  <strong>My Orders</strong>
                  <span>Track shipments and order history</span>
                </div>
              </Link>
              <Link to="/cart" className="shortcut-item">
                <span className="material-symbols-outlined">shopping_cart</span>
                <div>
                  <strong>Shopping Cart</strong>
                  <span>Review novels ready for checkout</span>
                </div>
              </Link>
              <Link to="/shop" className="shortcut-item">
                <span className="material-symbols-outlined">auto_stories</span>
                <div>
                  <strong>Browse Catalog</strong>
                  <span>Discover new releases and classics</span>
                </div>
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" className="shortcut-item">
                  <span className="material-symbols-outlined">
                    admin_panel_settings
                  </span>
                  <div>
                    <strong>Admin Dashboard</strong>
                    <span>Add and manage novels</span>
                  </div>
                </Link>
              )}
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Account;
