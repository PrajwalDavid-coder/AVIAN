import { useEffect, useState} from "react";
import "./App.css";

function App() {
  const [backend, setBackend] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/health/")
      .then((response) => {
        if(!response.ok) {
          throw new Error("Backend connection failed");
        }
        return response.json();
      })
      .then((data) => {
        setBackend(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  },[]);

  return (
    <div className = "app">
      <h1>AVIAN</h1>
      <p>AI-Powered Bird Species Recognition</p>

      <h2>System Status</h2>

      {loading && <p>Connection to backend...</p>}

      {error && <p>Error: {error}</p>}

      {backend && (
        <div>
          <p>Project: {backend.project}</p>
          <p>Status: {backend.status}</p>
          <p>{backend.message}</p>
          <p>Version: {backend.version}</p>
        </div>
      )}
    </div>
  );
}

export default App;
