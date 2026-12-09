import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  BriefcaseBusiness,
  BrainCircuit,
  Monitor,
  Zap,
  Building2,
  Cog,
} from "lucide-react";
import "../App.css";

const departments = [
  {
    name: "Computer Science Engineering",
    shortName: "CSE",
    description: "Programming, software development, and computing.",
    icon: Code2,
  },
  {
    name: "Electronics and Communication",
    shortName: "ECE",
    description: "Electronics, communication, and signal processing.",
    icon: Cpu,
  },
  {
    name: "Mechanical Engineering",
    shortName: "MECH",
    description: "Mechanical systems, design, and manufacturing.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Artificial Intelligence and Data Science",
    shortName: "AIDS",
    description: "AI, machine learning, and data science.",
    icon: BrainCircuit,
  },
  {
    name: "Information Technology",
    shortName: "IT",
    description: "Information systems, networks, and software.",
    icon: Monitor,
  },
  {
    name: "Electrical and Electronics Engineering",
    shortName: "EEE",
    description: "Electrical systems, circuits, and power.",
    icon: Zap,
  },
  {
    name: "Civil Engineering",
    shortName: "CIVIL",
    description: "Construction, structures, and infrastructure.",
    icon: Building2,
  },
  {
    name: "Master of Business Administration",
    shortName: "MBA",
    description: "Business management and administration.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Master of Computer Applications",
    shortName: "MCA",
    description: "Computer applications and software development.",
    icon: Code2,
  },
  {
    name: "Mechanical Engineering",
    shortName: "ME",
    description: "Mechanical engineering subjects and materials.",
    icon: Cog,
  },
];

export default function Departments() {
  return (
    <div className="departments-page">
      <header className="departments-header">
        <Link to="/dashboard" className="departments-back">
          <ArrowLeft size={18} /> Dashboard
        </Link>

        <Link to="/dashboard" className="brand">
          <BookOpen />
          <span>NoteNest</span>
        </Link>
      </header>

<main className="departments-main departments-main-centered">        <p className="departments-eyebrow">YOUR STUDY LIBRARY</p>
        <h1>Choose your department</h1>
        <p className="departments-intro">
          Select your department to explore semesters, subjects, and study materials.
        </p>

        <section className="department-grid">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <Link
                to={`/departments/${department.shortName}`}
                className="department-card"
                key={department.shortName}
              >
                <div className="department-icon"><Icon /></div>
                <p className="department-code">{department.shortName}</p>
                <h2>{department.name}</h2>
                <p className="department-description">{department.description}</p>
                <span className="department-link">
                  Explore semesters <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}