import { useState } from "react";
import { Link } from "react-router-dom";
import "./AIStudyHelper.css";

export default function AIStudyHelper() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("");

  const explainTopic = () => {
    if (!topic.trim()) {
      setResult("Please enter a topic first.");
      setMode("message");
      return;
    }

    setResult(
      `Demo explanation for "${topic}":\n\nThis topic is an important concept to understand. Start by learning its definition, identify its key points, and review a simple example. Then try explaining it in your own words to check your understanding.\n\nNote: This is sample demo content, not a real AI-generated explanation.`
    );
    setMode("explain");
  };

  const generateQuestions = () => {
    if (!topic.trim()) {
      setResult("Please enter a topic first.");
      setMode("message");
      return;
    }

    setResult(
      `Sample questions for "${topic}":\n\n1. Define ${topic}.\n2. Explain the main features of ${topic}.\n3. Describe one practical application of ${topic}.\n\nNote: These are demo questions, not real AI-generated questions.`
    );
    setMode("questions");
  };

  return (
    <div className="ai-helper-page">
      <header className="ai-helper-header">
        <Link to="/dashboard" className="ai-helper-nav">
          ← Dashboard
        </Link>
        <span className="ai-demo-label">Demo Mode</span>
      </header>

      <main className="ai-helper-main">
        <p className="ai-helper-eyebrow">NOTENEST STUDY TOOLS</p>
        <h1>AI Study Helper</h1>
        <p className="ai-helper-description">
          Enter a topic to view a sample explanation or practice questions.
        </p>

        <section className="ai-helper-card">
          <label htmlFor="study-topic">What topic are you studying?</label>
          <input
            id="study-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Data Structures"
          />

          <div className="ai-helper-actions">
            <button onClick={explainTopic}>Explain Topic</button>
            <button onClick={generateQuestions} className="secondary">
              Generate Questions
            </button>
          </div>

          {result && (
            <div className={`ai-helper-result ${mode}`}>
              <h2>{mode === "questions" ? "Practice Questions" : "Study Result"}</h2>
              <p>{result}</p>
            </div>
          )}
        </section>

        <p className="ai-helper-note">
          Demo mode — no AI API connected. The displayed responses are sample
          content.
        </p>
      </main>
    </div>
  );
}