import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!query) return;
    
    setLoading(true);
    setError(null);
    setResults([]);

    try {
      // Connect to your Backend API
      const response = await axios.get(`http://https://beyondchats-api-9t1a.onrender.com/api/ai-search?q=${query}`);
      setResults(response.data.results);
      if (response.data.results.length === 0) {
        setError("No results found. Try keywords like 'chatbot', 'pricing', or 'support'.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the server. Is the Backend running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>🤖 BeyondChats AI Agent</h1>
        <p>Search insights from the scraped knowledge base.</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Ask something (e.g., 'features', 'pricing')..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Thinking..." : "Search"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="results-grid">
        {results.map((item, index) => (
          <div key={index} className="card">
            <div className="card-header">
              <span className="tag">AI Analysis</span>
              <a href={item.source_url} target="_blank" rel="noreferrer" className="link">
                View Source ↗
              </a>
            </div>
            
            <div className="card-content">
              <h3>{item.source_url.split('/blogs/')[1]?.replace(/\//g, '') || "Article"}</h3>
              <div className="ai-text">
                {/* Render the AI text nicely */}
                {item.analysis.split('\n').filter(line => line.trim() !== '').map((line, i) => (
                  <p key={i} style={{ marginBottom: '8px' }}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;