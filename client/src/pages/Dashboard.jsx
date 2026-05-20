import React from "react";
import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard").then(res => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="grid">
        <div className="card stat"><span>Total Tasks</span><strong>{data.totalTasks}</strong></div>
        <div className="card stat"><span>Completed</span><strong>{data.completedTasks}</strong></div>
        <div className="card stat"><span>Pending</span><strong>{data.pendingTasks}</strong></div>
        <div className="card stat danger"><span>Overdue</span><strong>{data.overdueTasks}</strong></div>
      </div>

      <h2>Project Progress</h2>
      <div className="card">
        {data.projectProgress.length === 0 && <p>No project progress available.</p>}
        {data.projectProgress.map(p => (
          <div className="progress-row" key={p.projectId}>
            <div><strong>{p.projectTitle}</strong><p>{p.done}/{p.total} completed</p></div>
            <div className="progress"><div style={{ width: `${p.progress}%` }}></div></div>
            <b>{p.progress}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}
