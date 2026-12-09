import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Video,
  ExternalLink,
} from "lucide-react";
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

const getSubjectName = (department, semester, subjectId) => {
  const index = Number(subjectId) - 1;

  if (
    department?.toUpperCase() === "CSE" &&
    semester === "1" &&
    cseSemesterOneSubjects[index]
  ) {
    return cseSemesterOneSubjects[index];
  }

  return `Subject ${subjectId}`;
};

export default function Materials() {
  const { department, semester, subjectId } = useParams();
  const subjectName = getSubjectName(department, semester, subjectId);

  const searchText = encodeURIComponent(
    `Anna University ${subjectName} semester 1 study materials`
  );
  const videoText = encodeURIComponent(
    `Anna University ${subjectName} semester 1 lessons`
  );
  const questionsText = encodeURIComponent(
    `Anna University ${subjectName} semester 1 important questions`
  );
  const papersText = encodeURIComponent(
    `Anna University ${subjectName} semester 1 previous year question paper`
  );

  const materials = [
    {
      title: "Study Notes",
      type: "Study resource",
      description: `Find study notes and learning resources for ${subjectName}.`,
      icon: FileText,
      action: "Find notes",
      url: `https://www.google.com/search?q=${searchText}`,
    },
    {
      title: "Learning Videos",
      type: "Video",
      description: `Explore video lessons for ${subjectName}.`,
      icon: Video,
      action: "Watch videos",
      url: `https://www.youtube.com/results?search_query=${videoText}`,
    },
    {
      title: "Important Questions",
      type: "Practice",
      description: "Search for revision and practice questions.",
      icon: BookOpen,
      action: "Find questions",
      url: `https://www.google.com/search?q=${questionsText}`,
    },
    {
      title: "Previous Year Papers",
      type: "Question papers",
      description: "Search for previous-year question papers.",
      icon: FileText,
      action: "Find papers",
      url: `https://www.google.com/search?q=${papersText}`,
    },
  ];

  return (
    <div className="departments-page">
      <header className="departments-header">
  <Link
    to={`/departments/${department}/semester/${semester}`}
    className="departments-back"
  >
    <ArrowLeft size={18} /> Subjects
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
        <h1>{subjectName}</h1>
        <p className="departments-intro">
          Explore study resources, video lessons, practice questions, and question papers.
        </p>

        <section className="materials-grid">
          {materials.map((material) => {
            const Icon = material.icon;

            return (
              <article className="material-card" key={material.title}>
                <div className="material-icon">
                  <Icon />
                </div>
                <p className="material-type">{material.type}</p>
                <h2>{material.title}</h2>
                <p className="material-description">{material.description}</p>

                <a
                  className="material-action"
                  href={material.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {material.action}
                  <ExternalLink size={17} />
                </a>
              </article>
            );
          })}
        </section>

        <p className="material-placeholder">
          These are resource-search links. Subject-specific verified PDFs and notes
          can be added later.
        </p>
      </main>
    </div>
  );
}