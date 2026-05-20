import React from "react";
import { useEffect, useState } from "react";
import api from "../api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  async function load() {
    const res = await api.get("/tasks");
    setTasks(res.data);
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(taskId, status) {
    await api.patch(`/tasks/${taskId}/status`, { status });
    load();
  }

  return (
    <div>
      <h1>Tasks</h1>
      <div className="list">
        {tasks.map(task => (
          <div className="card item" key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Project: <b>{task.project_title}</b></p>
            <p>Assigned to: {task.assigned_to_name}</p>
            <p>Due: {new Date(task.due_date).toLocaleDateString()}</p>
            <select value={task.status} onChange={e => updateStatus(task.id, e.target.value)}>
              <option value="TODO">TODO</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="DONE">DONE</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
