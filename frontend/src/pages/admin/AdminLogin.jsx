import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "./Admin.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { apiRequest } from "../../api/client";

function AdminLogin() {
  const { user, loading, refreshUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!loading && user?.role === "admin") {
      navigate("/admin", { replace: true });
    }
  }, [loading, user, navigate]);

  if (loading) return null;
  if (user?.role === "admin") return <Navigate to="/admin" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await apiRequest("/api/auth/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      await refreshUser();
      showToast("Administrator signed in", "success");
      navigate("/admin", { replace: true });
    } catch (err) {
      showToast(err.message || "Administrator login failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className="admin-login-page">
        <div className="admin-login-card">
          <Link to="/" className="admin-login-brand">
            Readi<span>mall</span>
          </Link>
          <div className="admin-login-icon">
            <span className="material-symbols-outlined">
              admin_panel_settings
            </span>
          </div>
          <div className="admin-login-heading">
            <span>Restricted area</span>
            <h1>Administrator Sign In</h1>
            <p>Sign in with an account that has administrator access.</p>
          </div>

          <form className="admin-login-form" onSubmit={handleSubmit}>
            <label>
              <span>Email address</span>
              <div className="admin-login-input">
                <span className="material-symbols-outlined">mail</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@example.com"
                  required
                  autoComplete="username"
                />
              </div>
            </label>

            <label>
              <span>Password</span>
              <div className="admin-login-input">
                <span className="material-symbols-outlined">lock</span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </label>

            {user?.role === "customer" && (
              <p className="admin-login-notice">
                You are signed in with a customer account. Please use an
                administrator account.
              </p>
            )}

            <button
              type="submit"
              className="admin-login-submit"
              disabled={submitting}
            >
              <span className="material-symbols-outlined">login</span>
              {submitting ? "Signing in..." : "Sign in to dashboard"}
            </button>
          </form>

          <Link to="/account" className="admin-login-back">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to customer account
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AdminLogin;
