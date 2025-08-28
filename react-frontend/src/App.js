import React, { useState } from "react";

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const callApi = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/hello"); // Laravel API endpoint
      if (!res.ok) throw new Error("API request failed");
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>React API Test</h1>
      <button onClick={callApi} disabled={loading}>
        {loading ? "Loading..." : "Call Laravel API"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {response && (
        <div style={{ marginTop: "1rem" }}>
          <strong>API Response:</strong>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
