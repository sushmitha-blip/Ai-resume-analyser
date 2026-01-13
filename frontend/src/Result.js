export default function Result({ data }) {
  return (
    <div className="result">
      <h2>Skill Match Score: {data.skillMatchScore}%</h2>

      <h3>Strengths</h3>
      <ul>{data.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>

      <h3>Weak Areas</h3>
      <ul>{data.weakAreas.map((w, i) => <li key={i}>{w}</li>)}</ul>

      <h3>Grammar Feedback</h3>
      <ul>{data.grammarFeedback.map((g, i) => <li key={i}>{g}</li>)}</ul>

      <h3>ATS Tips</h3>
      <ul>{data.atsTips.map((a, i) => <li key={i}>{a}</li>)}</ul>

      <h3>Improvement Suggestions</h3>
      <ul>{data.improvementSuggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </div>
  );
}
