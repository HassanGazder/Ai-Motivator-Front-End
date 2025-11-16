import React, { useState } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_BACKEND_URL || "https://ai-motivator-backend-production.up.railway.app";

function QuoteGenerator() {
  const [quote, setQuote] = useState("Click below to get a motivational quote!");
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/generate-quote`);
      setQuote(response.data.quote);
      console.log(quote)
    } catch {
      setQuote("Failed to generate quote. Try again!");
    }
    setLoading(false);
  };

  return (
    <div className="quote-box">
      <blockquote style={{ fontSize: "1.2rem", marginBottom: "20px" }}>{quote}</blockquote>
      <button onClick={fetchQuote} disabled={loading}>
        {loading ? "Generating..." : "Generate AI Quote"}
      </button>
    </div>
  );
}

export default QuoteGenerator;
