import { useState } from "react";
import { useGitHub } from "../hooks/useGitHub";
import ConsistencyScore from "../components/ConsistencyScore";

export default function Home() {
  const [username, setUsername] = useState("");
  const { data, loading, error, fetchProfile } = useGitHub();

  return(<div style={{ maxWidth: "720px", margin: "0 auto", padding: "40px 20px" }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "36px" }}>
        <h1 style={{ fontSize: "26px", fontWeight: "500", color: "#e6edf3" }}>
          GitHub Consistency Analyzer
        </h1>
        <p style={{ fontSize: "13px", color: "#7d8590", marginTop: "6px" }}>
          Track how consistently you ship code
        </p>
      </div>

      {/* Search bar */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "32px" }}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchProfile(username)}
          placeholder="Enter GitHub username..."
          style={{
            flex: 1,
            background: "#161b22",
            border: "1px solid #30363d",
            borderRadius: "8px",
            padding: "10px 14px",
            fontSize: "14px",
            color: "#e6edf3",
            outline: "none",
          }}
        />
        <button
          onClick={() => fetchProfile(username)}
          style={{
            background: "#238636",
            border: "none",
            borderRadius: "8px",
            padding: "10px 20px",
            fontSize: "14px",
            color: "#fff",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Analyze
        </button>
      </div>

      {/* States */}
      {loading && (
        <p style={{ textAlign: "center", color: "#7d8590" }}>Fetching data...</p>
      )}
      {error && (
        <p style={{ textAlign: "center", color: "#f85149" }}>{error}</p>
      )}

      {/* Results */}
      {data && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Profile card */}
          <div style={{
            background: "#161b22",
            border: "1px solid #30363d",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}>
            <img
              src={data.user.avatar_url}
              width={56}
              style={{ borderRadius: "50%", flexShrink: 0 }}
            />
            <div>
              <div style={{ fontSize: "16px", fontWeight: "500" }}>
                {data.user.login}
              </div>
              <div style={{ fontSize: "13px", color: "#7d8590", marginTop: "2px" }}>
                {data.user.name}
              </div>
              <div style={{ fontSize: "12px", color: "#3fb950", marginTop: "6px" }}>
                ● Active
              </div>
            </div>
          </div>

          {/* Consistency Score component */}
          <ConsistencyScore events={data.events} />

        </div>
      )}
    </div>
  );
}
