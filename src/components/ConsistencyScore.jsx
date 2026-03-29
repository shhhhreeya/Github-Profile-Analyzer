import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

function ArcGauge({ score }) {
  const radius = 54;
  const cx = 80;
  const cy = 70;
  const startAngle = Math.PI;
  const endAngle = 0;
  const totalAngle = Math.PI;
  const filled = totalAngle * (score / 100);

  const toXY = (angle) => ({
    x: cx + radius * Math.cos(Math.PI - angle),
    y: cy - radius * Math.sin(angle),
  });

  const start = toXY(0);
  const endBg = toXY(totalAngle);
  const endFill = toXY(filled);

  const color =
    score >= 70 ? "#3fb950" :
    score >= 40 ? "#d29922" : "#f85149";

  return (
    <svg width="160" height="90" viewBox="0 0 160 90">
      {/* Background arc */}
      <path
        d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${endBg.x} ${endBg.y}`}
        fill="none"
        stroke="#30363d"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Filled arc */}
      {score > 0 && (
        <path
          d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 ${filled > Math.PI / 2 ? 1 : 0} 1 ${endFill.x} ${endFill.y}`}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
        />
      )}
      {/* Score text */}
      <text x="80" y="62" textAnchor="middle" fill="#e6edf3" fontSize="22" fontWeight="500">
        {score}
      </text>
      <text x="80" y="80" textAnchor="middle" fill="#7d8590" fontSize="11">
        out of 100
      </text>
    </svg>
  );
}


export default function ConsistencyScore({ events }) {
  const activityMap = {};
  events.forEach((event) => {
    const date = event.created_at.split("T")[0];
    activityMap[date] = (activityMap[date] || 0) + 1;
  });

  const activeDays = Object.keys(activityMap).length;
  const totalDays = 30;
  const score = Math.min(100, Math.round((activeDays / totalDays) * 100));

  const dayCount = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  events.forEach((e) => {
    const day = dayNames[new Date(e.created_at).getDay()];
    dayCount[day]++;
  });

  const peakDay = Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0][0];
  const chartData = Object.entries(dayCount).map(([day, count]) => ({ day, count }));

  const cardStyle = {
    background: "#161b22",
    border: "1px solid #30363d",
    borderRadius: "8px",
    padding: "14px",
    textAlign: "center",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

      {/* Score + Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>

        {/* Arc Gauge card */}
        <div style={{
          background: "#161b22",
          border: "1px solid #30363d",
          borderRadius: "12px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}>
          <div style={{ fontSize: "13px", color: "#7d8590", marginBottom: "8px" }}>
            Consistency Score
          </div>
          <ArcGauge score={score} />
        </div>

        {/* Stat cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={cardStyle}>
            <div style={{ fontSize: "22px", fontWeight: "500" }}>{activeDays}</div>
            <div style={{ fontSize: "11px", color: "#7d8590", marginTop: "4px" }}>Active Days (last 30)</div>
          </div>
          <div style={cardStyle}>
            <div style={{ fontSize: "18px", fontWeight: "500", color: "#a5b4fc" }}>{peakDay}</div>
            <div style={{ fontSize: "11px", color: "#7d8590", marginTop: "4px" }}>Peak Day</div>
          </div>
          <div style={cardStyle}>
            <div style={{ fontSize: "22px", fontWeight: "500" }}>{events.length}</div>
            <div style={{ fontSize: "11px", color: "#7d8590", marginTop: "4px" }}>Total Events</div>
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div style={{
        background: "#161b22",
        border: "1px solid #30363d",
        borderRadius: "12px",
        padding: "20px",
      }}>
        <div style={{ fontSize: "13px", color: "#7d8590", marginBottom: "16px" }}>
          Activity by day of week
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="day" tick={{ fill: "#7d8590", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis allowDecimals={false} tick={{ fill: "#7d8590", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", color: "#e6edf3" }}
              cursor={{ fill: "#ffffff08" }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {chartData.map((entry) => (
                <Cell
                  key={entry.day}
                  fill={entry.day === peakDay ? "#6366f1" : "#30363d"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}