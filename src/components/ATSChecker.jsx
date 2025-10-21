import React, { useState } from "react";
import './ATSChecker.css';

const ATSChecker = () => {
  const [resumeText, setResumeText] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);

  // Common synonyms/abbreviations
  const synonyms = {
    javascript: ["js", "javascript"],
    "react": ["react", "react.js", "reactjs"],
    "node.js": ["node", "nodejs", "node.js"],
    "machine learning": ["ml", "machine learning"],
    "c++": ["cpp", "c++"],
  };

  // Stop words to ignore
  const stopWords = ['the', 'and', 'for', 'with', 'you', 'your', 'are', 'that', 'this', 'from', 'have'];

  // Normalize text: lowercase, remove punctuation
  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .replace(/[.,#!$%&*;:{}=\-_`~()]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  };

  const extractKeywords = (text) => {
    let words = text.split(/\s+/).filter(word => word.length > 2 && !stopWords.includes(word));
    // Include multi-word phrases from synonyms
    Object.keys(synonyms).forEach(key => {
      if (text.includes(key)) words.push(key);
    });
    return [...new Set(words)]; // remove duplicates
  };

  const matchSynonyms = (keyword, resumeWords) => {
    const lowerKey = keyword.toLowerCase();
    if (synonyms[lowerKey]) {
      return synonyms[lowerKey].some(syn => resumeWords.includes(syn));
    }
    return resumeWords.includes(lowerKey);
  };

  const getATSScore = (resumeText, jobDescription) => {
    const normalizedResume = normalizeText(resumeText);
    const normalizedJD = normalizeText(jobDescription);

    const resumeWords = normalizedResume.split(/\s+/);
    const jdKeywords = extractKeywords(normalizedJD);

    let matchedKeywords = [];
    let missingKeywords = [];

    jdKeywords.forEach(word => {
      if (matchSynonyms(word, resumeWords)) {
        matchedKeywords.push(word);
      } else {
        missingKeywords.push(word);
      }
    });

    // Weighted scoring: each keyword counts equally for now, can add weights later
    const score = jdKeywords.length > 0 ? Math.round((matchedKeywords.length / jdKeywords.length) * 100) : 0;

    return { score, matchedKeywords, missingKeywords };
  };

  const handleCheck = () => {
    const analysis = getATSScore(resumeText, jobDesc);
    setResult(analysis);
  };

  return (
    <div className="ats-checker-container">
      <h2>Advanced ATS Checker</h2>

      <textarea
        placeholder="Paste your RESUME here..."
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        rows={8}
      />

      <textarea
        placeholder="Paste JOB DESCRIPTION here..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
        rows={8}
      />

      <button onClick={handleCheck}>Check ATS Score</button>

      {result && (
        <div className="ats-result">
          <h3>ATS Score: {result.score}%</h3>
          <p><strong>Matched Keywords:</strong> {result.matchedKeywords.join(", ")}</p>
          <p><strong>Missing Keywords:</strong> {result.missingKeywords.join(", ")}</p>
        </div>
      )}
    </div>
  );
};

export default ATSChecker;
