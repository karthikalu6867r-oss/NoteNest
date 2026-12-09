import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import "../App.css";

const cseSemesterOneSubjects = [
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

const genericSubjects = [
  "Mathematics",
  "Programming / Core Subject",
  "Engineering Science",
  "Department Elective",
  "Practical / Laboratory",
];

export default function Subjects() {
  const { department, semester } = useParams();

  const subjects =
    department?.toUpperCase() === "CSE" && semester === "1"
      ? cseSemesterOneSubjects
      : genericSubjects;

  return (
    <div className="departments-page">
      
        <header className="departments-header">
  <Link
    to={`/departments/${department}`}
    className="departments-back"
  >
    <ArrowLeft size={18} /> Semesters
  </Link>

  <Link to="/dashboard" className="departments-back">
    <BookOpen size={18} /> Dashboard
  </Link>

  <Link to="/dashboard" className="brand">
    <BookOpen />
    <span>NoteNest</span>
  </Link>
</header>

<main className="departments-main departments-main-centered">        <p className="departments-eyebrow">
          {department} · SEMESTER {semester}
        </p>
        <h1>Explore your subjects</h1>
        <p className="departments-intro">
          Choose a subject to explore study resources, videos, and practice questions.
        </p>

        <section className="subject-grid">
          {subjects.map((subject, index) => (
            <Link
              to={`/departments/${department}/semester/${semester}/subjects/${index + 1}`}
              className="subject-card"
              key={subject}
            >
              <div className="subject-icon">
                <BookOpen />
              </div>
              <h2>{subject}</h2>
              <span>
                View materials <ArrowRight size={17} />
              </span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}