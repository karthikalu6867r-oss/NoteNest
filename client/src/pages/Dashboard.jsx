import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  BookOpen,
  LogOut,
  Search,
  FileText,
  Video,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import "../App.css";

const searchableSubjects = [
  "Professional English - I",
  "Matrices and Calculus",
  "Engineering Physics",
  "Engineering Chemistry",
  "Problem Solving and Python Programming",
  "Heritage of Tamils",
  "Python Programming Laboratory",
  "Physics and Chemistry Laboratory",
  "English Laboratory",
];

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const user = JSON.parse(localStorage.getItem("notenest_user") || "null");

  const filteredSubjects = searchableSubjects.filter((subject) =>
    subject.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleSubjectClick = (index) => {
    navigate(`/departments/CSE/semester/1/subjects/${index + 1}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("notenest_token");
    localStorage.removeItem("notenest_user");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="brand">
          <BookOpen />
          <span>NoteNest</span>
        </Link>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={18} />
          Log out
        </button>
      </header>

      <main className="dashboard-main">
        {location.state?.successMessage && (
          <div className="dashboard-success">
            {location.state.successMessage}
          </div>
        )}

        <section className="dashboard-welcome dashboard-welcome-centered">
          <p className="dashboard-eyebrow">YOUR LEARNING SPACE</p>
          <h1>Welcome{user?.name ? `, ${user.name}` : " back"}!</h1>
          <p>
            Keep your study materials organized and make every study session count.
          </p>
        </section>

        <section className="dashboard-search">
          <Search size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search CSE Semester 1 subjects..."
          />
        </section>

        {searchQuery.trim() && (
          <section className="dashboard-search-results">
            {filteredSubjects.length > 0 ? (
              filteredSubjects.map((subject) => {
                const index = searchableSubjects.indexOf(subject);

                return (
                  <button
                    className="dashboard-search-result"
                    key={subject}
                    onClick={() => handleSubjectClick(index)}
                  >
                    <BookOpen size={18} />
                    <span>{subject}</span>
                  </button>
                );
              })
            ) : (
              <p className="dashboard-search-empty">
                No matching CSE Semester 1 subjects found.
              </p>
            )}
          </section>
        )}

        <section className="dashboard-cards">
          <Link to="/departments" className="dashboard-card">
            <div className="dashboard-card-icon">
              <GraduationCap />
            </div>
            <h2>Browse Subjects</h2>
            <p>Explore materials by department, semester, and subject.</p>
          </Link>

          <Link to="/departments" className="dashboard-card">
            <div className="dashboard-card-icon">
              <FileText />
            </div>
            <h2>Study Notes</h2>
            <p>
              Choose a department and subject to find study notes and question
              papers.
            </p>
          </Link>

          <Link to="/departments" className="dashboard-card">
            <div className="dashboard-card-icon">
              <Video />
            </div>
            <h2>Video Resources</h2>
            <p>Choose a subject to explore related learning videos.</p>
          </Link>

          <Link to="/ai-study-helper" className="dashboard-card">
            <div className="dashboard-card-icon">
              <Sparkles />
            </div>
            <h2>AI Study Helper</h2>
            <p>Explore sample topic explanations and practice questions.</p>
          </Link>
        </section>

        <p className="dashboard-coming-soon">
          Your study materials will appear here as we add them.
        </p>
      </main>
    </div>
  );
}