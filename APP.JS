import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [jsonInput, setJsonInput] = useState("");
  const [parsed, setParsed] = useState(null);

  const handleParse = () => {
    try {
      setParsed(JSON.parse(jsonInput));
    } catch (e) {
      alert("Invalid JSON!");
    }
  };

  const renderTree = (obj) => {
    if (typeof obj !== "object" || obj === null)
      return <span className="value">{String(obj)}</span>;
    return (
      <ul>
        {Object.entries(obj).map(([key, value]) => (
          <li key={key}>
            <strong>{key}:</strong> {renderTree(value)}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="container">
      <h1>JSON Visualizer 🌳</h1>
      <textarea
        placeholder="Paste JSON here..."
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
      />
      <button onClick={handleParse}>Visualize</button>
      <div className="output">{parsed && renderTree(parsed)}</div>
      <footer>Created by Bonny Smita Das 💜</footer>
    </div>
  );
}
