
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Brain,
  ChevronRight,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Menu,
  Search,
  Sparkles,
  Video,
} from "lucide-react";
import "./App.css";

const departments = [
  { name: "Computer Science", code: "CSE", icon: "⌘", color: "sage" },
  { name: "Information Technology", code: "IT", icon: "◈", color: "amber" },
  { name: "Electronics", code: "ECE", icon: "⌁", color: "rose" },
  { name: "Electrical", code: "EEE", icon: "ϟ", color: "blue" },
];

const features = [
  {
    icon: FileText,
    title: "Your notes, organized",
    text: "Find semester-wise notes, study materials and previous year papers in one place.",
  },
  {
    icon: Brain,
    title: "Study smarter with AI",
    text: "Turn lengthy notes into quick summaries and practice questions.",
  },
  {
    icon: Video,
    title: "Learn beyond textbooks",
    text: "Discover useful video lessons alongside your study materials.",
  },
];

function LandingPage() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-mark">
            <BookOpen size={22} />
            <Sparkles size={11} className="brand-sparkle" />
          </span>
          <span>note<span className="brand-light">nest</span></span>
        </a>

        <nav className="nav-links">
          <a href="#departments">Departments</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <a className="login-link" href="/login">Log in</a>
          <a className="button button-dark nav-register" href="/register">
            Get started <ArrowRight size={16} />
          </a>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={23} />
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow-dot" />
              YOUR CAMPUS. YOUR KNOWLEDGE.
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              A little more
              <br />
              <span className="heading-serif">knowledge.</span>
              <br />
              A lot more you.
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              Your notes, videos, question papers and study resources —
              thoughtfully brought together to make every study session count.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              <a className="button button-dark" href="/register">
                Explore your library <ArrowRight size={17} />
              </a>
              <a className="text-link" href="#departments">
                Browse departments <ChevronRight size={16} />
              </a>
            </motion.div>

            <div className="hero-note">
              <span className="avatar-stack">
                <span>K</span><span>S</span><span>A</span>
              </span>
              <p>Made for students, <strong>by students.</strong></p>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="floating-label label-top">
              <Sparkles size={15} />
              <span>Study smarter</span>
            </div>

            <div className="study-card main-study-card">
              <div className="card-topline">
                <span className="mini-tag">SEMESTER 05</span>
                <span className="card-dots">•••</span>
              </div>
              <div className="book-illustration">
                <div className="book-page page-back" />
                <div className="book-page page-front">
                  <span className="page-line line-long" />
                  <span className="page-line" />
                  <span className="page-line line-short" />
                  <span className="page-highlight" />
                </div>
              </div>
              <span className="card-category">COMPUTER SCIENCE</span>
              <h3>Database<br />Management Systems</h3>
              <div className="card-bottom">
                <span><FileText size={14} /> Study notes</span>
                <span className="round-arrow"><ArrowRight size={15} /></span>
              </div>
            </div>

            <div className="floating-label label-left">
              <div className="label-icon"><Brain size={17} /></div>
              <div>
                <strong>AI Study Buddy</strong>
                <small>Ready to help</small>
              </div>
            </div>

            <div className="floating-label label-bottom">
              <Download size={16} />
              <span>Learn at your pace</span>
            </div>
          </motion.div>
        </section>

        <section className="search-strip">
          <div className="search-intro">
            <span className="search-kicker">FIND YOUR NEXT</span>
            <strong>Study resource</strong>
          </div>
          <a className="search-box" href="/dashboard">
            <Search size={19} />
            <span>Search notes, subjects, videos...</span>
            <kbd>⌕</kbd>
          </a>
          <div className="search-decoration">
            <Layers size={20} />
            <span>One library. Every semester.</span>
          </div>
        </section>

        <section className="departments section-wrap" id="departments">
          <div className="section-heading">
            <div>
              <span className="section-kicker">YOUR ACADEMIC WORLD</span>
              <h2>Find your <span className="heading-serif">department.</span></h2>
            </div>
            <a href="/departments" className="text-link">
              View all <ArrowRight size={16} />
            </a>
          </div>

          <div className="department-grid">
            {departments.map((department, index) => (
              <motion.a
                href="/departments"
                className={`department-card ${department.color}`}
                key={department.code}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="department-icon">{department.icon}</div>
                <span className="department-code">{department.code}</span>
                <h3>{department.name}</h3>
                <div className="department-bottom">
                  <span>Explore materials</span>
                  <ArrowRight size={17} />
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-wrap">
            <div className="section-heading feature-heading">
              <div>
                <span className="section-kicker">MORE THAN JUST NOTES</span>
                <h2>Everything you need.<br /><span className="heading-serif">Nothing in the way.</span></h2>
              </div>
              <p>Less searching. More learning. NoteNest brings your academic world into one thoughtful space.</p>
            </div>

            <div className="features-grid">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.article
                    className="feature-card"
                    key={feature.title}
                    whileHover={{ y: -5 }}
                  >
                    <div className="feature-icon"><Icon size={22} /></div>
                    <span className="feature-number">0{index + 1}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cta-section" id="about">
          <div className="cta-decoration">n.</div>
          <span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Make room for<br /><span className="heading-serif">what you’ll become.</span></h2>
          <p>Your learning journey deserves a better home.</p>
          <a className="button button-cream" href="/register">
            Join NoteNest <ArrowRight size={17} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="/">
          <span className="brand-mark"><BookOpen size={19} /></span>
          <span>note<span className="brand-light">nest</span></span>
        </a>
        <p>Thoughtfully made for curious minds.</p>
        <span className="footer-copy">© 2026 NoteNest</span>
      </footer>
    </div>
  );
}

export default LandingPage;
