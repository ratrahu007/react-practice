import React, { useState } from "react";
import './App.css';
import GitHubProfileViewer from './components/GitHubProfileViewer';

function App() {
  const [username, setUsername] = useState(""); // input value
  const [submittedUsername, setSubmittedUsername] = useState(""); // triggers fetch

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedUsername(username); // pass to GitHubProfileViewer
  };

  return (
    <div className="App">
      <h1>GitHub Profile Viewer</h1>
      
      {/* Input Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Fetch Profile</button>
      </form>

      {/* Pass submittedUsername to fetch */}
      {submittedUsername && <GitHubProfileViewer username={submittedUsername} />}
    </div>
  );
}

export default App;
