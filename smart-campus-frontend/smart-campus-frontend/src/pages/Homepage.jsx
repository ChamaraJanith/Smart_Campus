import { useEffect, useRef, useState } from "react";
import "./Homepage.css";

// Curated Unsplash images — campus / university themed
const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    label: "Lecture Halls",
    tag: "Facilities",
  },
  {
    url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
    label: "Research Labs",
    tag: "Labs",
  },
  {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    label: "Meeting Rooms",
    tag: "Bookings",
  },
  {
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    label: "Campus Grounds",
    tag: "Campus",
  },
  {
    url: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800&q=80",
    label: "AV Equipment",
    tag: "Assets",
  },
  {
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
    label: "Collaboration Spaces",
    tag: "Spaces",
  },
];

const TESTIMONIALS = [
  {
    name: "Dr. Ashan Perera",
    role: "Faculty Head, Computing",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    text: "SmartCampus cut our room booking conflicts by 90%. The approval workflow is seamless.",
  },
  {
    name: "Nimasha Silva",
    role: "Student, Year 3",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    text: "Booking a projector used to take days. Now it's done in under a minute.",
  },
  {
    name: "Kamal Fernando",
    role: "Campus Technician",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    text: "The incident ticketing system keeps me on top of every fault report with zero missed updates.",
  },
];

const STATS = [
  { value: "500+", label: "Bookable Resources" },
  { value: "12K+", label: "Bookings Made" },
  { value: "98%", label: "Uptime" },
  { value: "3 min", label: "Avg. Response Time" },
];

const FEATURES = [
  {
    icon: "🏛️",
    title: "Facilities & Assets",
    desc: "Browse and manage lecture halls, labs, meeting rooms, and equipment with real-time availability.",
    color: "#6366f1",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=70",
  },
  {
    icon: "📅",
    title: "Smart Booking",
    desc: "Request, approve, and track bookings with conflict detection and automated workflows.",
    color: "#06b6d4",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=70",
  },
  {
    icon: "🔧",
    title: "Incident Ticketing",
    desc: "Report faults, attach evidence, and track resolution from OPEN to CLOSED in real time.",
    color: "#f59e0b",
    img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&q=70",
  },
  {
    icon: "🔔",
    title: "Notifications",
    desc: "Stay updated on booking approvals, ticket changes, and comments instantly.",
    color: "#10b981",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=70",
  },
  {
    icon: "🔐",
    title: "Role-Based Access",
    desc: "Secure OAuth 2.0 login with USER, ADMIN, and TECHNICIAN roles protecting every route.",
    color: "#ec4899",
    img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&q=70",
  },
  {
    icon: "📊",
    title: "Analytics Dashboard",
    desc: "Admins get insights on top resources, peak hours, and ticket resolution metrics.",
    color: "#8b5cf6",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=70",
  },
];

const WORKFLOW = [
  { step: "01", title: "Sign In", desc: "Login with Google OAuth 2.0", icon: "🔑" },
  { step: "02", title: "Browse", desc: "Find available rooms & equipment", icon: "🔍" },
  { step: "03", title: "Book", desc: "Submit a booking request", icon: "📋" },
  { step: "04", title: "Approved", desc: "Get notified instantly", icon: "✅" },
];

function FloatingOrb({ style }) {
  return <div className="orb" style={style} />;
}

function StatCard({ value, label, index }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const observed = useRef(false);
  const suffix = value.replace(/[\d]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !observed.current) {
          observed.current = true;
          const num = parseInt(value.replace(/\D/g, "")) || 0;
          let start = 0;
          const step = Math.ceil(num / 60);
          const timer = setInterval(() => {
            start += step;
            if (start >= num) { setCount(num); clearInterval(timer); }
            else setCount(start);
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="stat-card" ref={ref} style={{ animationDelay: `${index * 0.1}s` }}>
      <span className="stat-value">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Homepage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <div className="hp-root">
      {/* Navbar */}
      <nav className="hp-nav">
        <div className="hp-nav-inner">
          <div className="hp-logo">
            <span className="hp-logo-icon">🎓</span>
            <span className="hp-logo-text">SmartCampus</span>
          </div>
          <div className="hp-nav-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#stats">Stats</a>
          </div>
          <div className="hp-nav-actions">
            <a href="/login" className="btn-ghost">Sign In</a>
            <a href="/register" className="btn-primary">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hp-hero" ref={heroRef}>
        <div className="hp-hero-bg">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?w=1600&q=60"
            alt=""
            aria-hidden="true"
          />
        </div>
        <FloatingOrb style={{ top: "10%", left: "5%", width: 400, height: 400, background: "radial-gradient(circle, rgba(99,102,241,0.3), transparent 70%)", animationDuration: "8s" }} />
        <FloatingOrb style={{ top: "30%", right: "5%", width: 350, height: 350, background: "radial-gradient(circle, rgba(6,182,212,0.25), transparent 70%)", animationDuration: "10s", animationDelay: "2s" }} />
        <FloatingOrb style={{ bottom: "10%", left: "30%", width: 300, height: 300, background: "radial-gradient(circle, rgba(139,92,246,0.2), transparent 70%)", animationDuration: "12s", animationDelay: "4s" }} />

        <div className="hp-hero-content">
          <div className="hp-badge">✨ Smart Campus Operations Hub</div>
          <h1 className="hp-hero-title">
            Manage Your Campus
            <span className="hp-gradient-text"> Smarter</span>
          </h1>
          <p className="hp-hero-sub">
            One unified platform for facility bookings, asset management, and incident ticketing — built for modern universities.
          </p>
          <div className="hp-hero-btns">
            <a href="/register" className="btn-hero-primary">
              Get Started Free
              <span className="btn-arrow">→</span>
            </a>
            <a href="#features" className="btn-hero-ghost">
              Explore Features
            </a>
          </div>
        </div>

        {/* 3D Floating Card */}
        <div
          className="hp-3d-card"
          style={{ transform: `perspective(1000px) rotateY(${mousePos.x * 0.5}deg) rotateX(${-mousePos.y * 0.5}deg)` }}
        >
          <div className="card-glow" />
          <div className="card-header">
            <span className="card-dot red" /><span className="card-dot yellow" /><span className="card-dot green" />
            <span className="card-title">Booking Dashboard</span>
          </div>
          <div className="card-body">
            {[
              { room: "Lab A-201", time: "09:00 – 11:00", status: "approved" },
              { room: "Meeting Rm 3", time: "13:00 – 14:00", status: "pending" },
              { room: "Projector #7", time: "15:00 – 16:00", status: "approved" },
              { room: "Lecture Hall B", time: "10:00 – 12:00", status: "rejected" },
            ].map((b, i) => (
              <div className="card-row" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="card-row-info">
                  <span className="card-room">{b.room}</span>
                  <span className="card-time">{b.time}</span>
                </div>
                <span className={`card-badge ${b.status}`}>{b.status}</span>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <span>🔔 2 new notifications</span>
            <span className="card-view">View all →</span>
          </div>
        </div>

        <div className="hp-scroll-hint">
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Stats */}
      <section className="hp-stats" id="stats">
        {STATS.map((s, i) => <StatCard key={i} {...s} index={i} />)}
      </section>

      {/* Features */}
      <section className="hp-features" id="features">
        <div className="section-label">Core Modules</div>
        <h2 className="section-title">Everything your campus needs</h2>
        <p className="section-sub">Five integrated modules working together to streamline operations.</p>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div className="feature-card" key={i} style={{ "--accent": f.color, animationDelay: `${i * 0.1}s` }}>
              <div className="feature-card-img">
                <img src={f.img} alt={f.title} loading="lazy" />
                <div className="feature-card-img-overlay" style={{ background: `linear-gradient(to bottom, transparent 30%, ${f.color}22 100%)` }} />
              </div>
              <div className="feature-icon-wrap">
                <span className="feature-icon">{f.icon}</span>
                <div className="feature-icon-glow" style={{ background: f.color }} />
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <div className="feature-line" style={{ background: f.color }} />
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="hp-workflow" id="how">
        <div className="section-label">Workflow</div>
        <h2 className="section-title">How it works</h2>
        <div className="workflow-steps">
          {WORKFLOW.map((w, i) => (
            <div className="workflow-step" key={i}>
              <div className="step-number">{w.step}</div>
              <div className="step-icon">{w.icon}</div>
              <h3 className="step-title">{w.title}</h3>
              <p className="step-desc">{w.desc}</p>
              {i < WORKFLOW.length - 1 && <div className="step-connector" />}
            </div>
          ))}
        </div>
      </section>

      {/* Campus Gallery */}
      <section className="hp-gallery">
        <div className="section-label">Our Campus</div>
        <h2 className="section-title">Spaces you can book</h2>
        <p className="section-sub">From state-of-the-art labs to collaborative meeting rooms.</p>
        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img, i) => (
            <div className="gallery-item" key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              <img src={img.url} alt={img.label} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-tag">{img.tag}</span>
                <span className="gallery-label">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="hp-testimonials">
        <div className="section-label">Testimonials</div>
        <h2 className="section-title">Loved by the campus community</h2>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div className="testimonial-card" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="testimonial-stars">{"★".repeat(5)}</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="hp-cta">
        <div className="cta-orb" />
        <div className="cta-content">
          <h2 className="cta-title">Ready to modernize your campus?</h2>
          <p className="cta-sub">Join thousands of students and staff already using SmartCampus.</p>
          <div className="cta-btns">
            <a href="/register" className="btn-hero-primary">Create Free Account →</a>
            <a href="/login" className="btn-hero-ghost">Sign In</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="hp-footer">
        <div className="hp-logo">
          <span className="hp-logo-icon">🎓</span>
          <span className="hp-logo-text">SmartCampus</span>
        </div>
        <p className="footer-copy">© 2026 SmartCampus Operations Hub · IT3030 PAF Assignment · SLIIT</p>
      </footer>
    </div>
  );
}
