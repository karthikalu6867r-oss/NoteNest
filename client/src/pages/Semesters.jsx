import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import "../App.css";

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

export default function Semesters() {
  const { department } = useParams();

  return (
    <div className="departments-page">
     <header className="departments-header">
  <Link to="/departments" className="departments-back">
    <ArrowLeft size={18} /> Departments
  </Link>

  <Link to="/dashboard" className="departments-back">
    <BookOpen size={18} /> Dashboard
  </Link>

  <Link to="/dashboard" className="brand">
    <BookOpen />
    <span>NoteNest</span>
  </Link>
</header>

      <main className="departments-main departments-main-centered">
        <p className="departments-eyebrow">YOUR STUDY LIBRARY</p>
        <h1>{department} — Choose a semester</h1>
        <p className="departments-intro">
          Select a semester to explore its subjects and study materials.
        </p>

        <section className="semester-grid">
          {semesters.map((semester) => (
            <Link
              to={`/departments/${department}/semester/${semester}`}
              className="semester-card"
              key={semester}
            >
              <span className="semester-number">0{semester}</span>
              <h2>Semester {semester}</h2>
              <span className="semester-link">
                View subjects <ArrowRight size={17} />
              </span>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}