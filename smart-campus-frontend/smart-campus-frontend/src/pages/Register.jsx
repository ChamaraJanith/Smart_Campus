import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import "./Register.css";

const USER_TYPES = [
  { value: "STUDENT", label: "Student", icon: "🎓" },
  { value: "LECTURER", label: "Lecturer", icon: "👨‍🏫" },
  { value: "STAFF", label: "Staff", icon: "🏢" },
];

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    type: "STUDENT",
    role: "ROLE_USER",
  });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1); // 2-step form

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast.success("Account created! Please sign in.");
        setTimeout(() => navigate("/login"), 1200);
      } else {
        const text = await response.text();
        toast.error(text || "Registration failed");
      }
    } catch {
      toast.error("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  const canProceed = formData.name.trim() && formData.email.trim();

  return (
    <div className="reg-root">
      {/* Left panel */}
      <div className="reg-left">
        <div className="reg-left-bg" />
        <div className="reg-left-overlay" />
        <div className="reg-left-content">
          <div className="reg-brand">
            <span className="reg-brand-icon">🎓</span>
            <span className="reg-brand-name">SmartCampus</span>
          </div>

          <div className="reg-left-text">
            <h2>Join the smart<br />campus community.</h2>
            <p>Manage bookings, report incidents, and collaborate — all from one place.</p>
          </div>

          {/* Feature list */}
          <ul className="reg-feature-list">
            {[
              { icon: "✅", text: "Book rooms & equipment instantly" },
              { icon: "🔧", text: "Report and track facility issues" },
              { icon: "🔔", text: "Real-time notifications" },
              { icon: "🔐", text: "Secure OAuth 2.0 login" },
            ].map((f, i) => (
              <li key={i}>
                <span className="reg-feat-icon">{f.icon}</span>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>

          {/* Floating image cards */}
          <div className="reg-img-stack">
            <div className="reg-img-card reg-img-card-1">
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=300&q=80" alt="Campus" />
            </div>
            <div className="reg-img-card reg-img-card-2">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&q=80" alt="Meeting room" />
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="reg-right">
        <div className="reg-orb reg-orb-1" />
        <div className="reg-orb reg-orb-2" />

        <div className="reg-card">
          {/* Header */}
          <div className="reg-card-header">
            <h1>Create account</h1>
            <p>Get started with SmartCampus for free</p>
          </div>

          {/* Step indicator */}
          <div className="reg-steps">
            <div className={`reg-step ${step >= 1 ? "active" : ""}`}>
              <div className="reg-step-dot">1</div>
              <span>Your info</span>
            </div>
            <div className="reg-step-line" />
            <div className={`reg-step ${step >= 2 ? "active" : ""}`}>
              <div className="reg-step-dot">2</div>
              <span>Account setup</span>
            </div>
          </div>

          <form onSubmit={handleRegister} className="reg-form">
            {step === 1 && (
              <div className="reg-step-fields">
                <div className="reg-field">
                  <label htmlFor="name">Full Name</label>
                  <div className="reg-input-wrap">
                    <span className="reg-input-icon">👤</span>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div className="reg-field">
                  <label htmlFor="email">Email Address</label>
                  <div className="reg-input-wrap">
                    <span className="reg-input-icon">✉️</span>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="you@university.edu"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="reg-submit-btn"
                  onClick={() => setStep(2)}
                  disabled={!canProceed}
                >
                  Continue <span>→</span>
                </button>

                <div className="reg-divider"><span>or</span></div>

                <button className="reg-google-btn" onClick={handleGoogleLogin} type="button">
                  <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                    <path d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.6 20-21 0-1.3-.2-2.7-.5-4z" fill="#FFC107"/>
                    <path d="M6.3 14.7l7 5.1C15.1 16.1 19.2 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 5.1 29.6 3 24 3c-7.6 0-14.2 4.3-17.7 11.7z" fill="#FF3D00"/>
                    <path d="M24 45c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.4C29.6 36.1 27 37 24 37c-6 0-10.6-3.1-11.7-7.5l-7 5.4C8.1 41.1 15.5 45 24 45z" fill="#4CAF50"/>
                    <path d="M44.5 20H24v8.5h11.8c-.6 2.8-2.3 5.1-4.7 6.6l6.6 5.4C41.8 37.1 45 31 45 24c0-1.3-.2-2.7-.5-4z" fill="#1976D2"/>
                  </svg>
                  Sign up with Google
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="reg-step-fields">
                <div className="reg-field">
                  <label htmlFor="password">Password</label>
                  <div className="reg-input-wrap">
                    <span className="reg-input-icon">🔒</span>
                    <input
                      id="password"
                      type={showPass ? "text" : "password"}
                      name="password"
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="reg-eye-btn"
                      onClick={() => setShowPass((p) => !p)}
                      aria-label="Toggle password visibility"
                    >
                      {showPass ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <div className="reg-field">
                  <label>Account Type</label>
                  <div className="reg-type-grid">
                    {USER_TYPES.map((t) => (
                      <label
                        key={t.value}
                        className={`reg-type-card ${formData.type === t.value ? "selected" : ""}`}
                      >
                        <input
                          type="radio"
                          name="type"
                          value={t.value}
                          checked={formData.type === t.value}
                          onChange={handleChange}
                        />
                        <span className="reg-type-icon">{t.icon}</span>
                        <span className="reg-type-label">{t.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="reg-step2-actions">
                  <button
                    type="button"
                    className="reg-back-btn"
                    onClick={() => setStep(1)}
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="reg-submit-btn"
                    disabled={loading || !formData.password}
                  >
                    {loading ? <span className="reg-spinner" /> : <>Create Account ✓</>}
                  </button>
                </div>
              </div>
            )}
          </form>

          <p className="reg-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
