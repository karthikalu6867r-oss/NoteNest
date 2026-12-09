

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import Semesters from "./pages/Semesters";
import Subjects from "./pages/Subjects";
import Materials from "./pages/Materials";
import AIStudyHelper from "./pages/AIStudyHelper";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/departments/:department" element={<Semesters />} />
        <Route path="/departments/:department/semester/:semester"element={<Subjects />}/>
        <Route path="/departments/:department/semester/:semester/subjects/:subjectId"element={<Materials />}/>
         <Route path="/ai-study-helper" element={<AIStudyHelper />} />
      </Routes>
    </BrowserRouter>
  );
}

