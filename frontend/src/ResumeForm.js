import { useState } from "react";
import Result from "./Result";

export default function ResumeForm() {
  const [resumeText, setResumeText] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const analyzeResume = async () => {
    const formData = new FormData();
    formData.append("resumeText", resumeText);
    if (file) formData.append("resume", file);

    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <>
      <textarea
        placeholder="Paste resume text or upload PDF"
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
      />

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={analyzeResume}>Analyze Resume</button>

      {result && <Result data={result} />}
    </>
  );
}
