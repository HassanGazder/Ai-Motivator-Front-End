import React from "react";
import QuoteGenerator from "./QuoteGenerator";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>💡 AI Motivator</h1>
      <p>Get inspired with one click!</p>
      <QuoteGenerator />
    </div>
  );
}

export default App;
