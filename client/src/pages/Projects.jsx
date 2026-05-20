import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [error, setError] = useState("");
  const user = JSON.parse(localStorage.getItem("teamflow_user") || "{}");

  async function load() {
    const res = await api.get("/projects");
    setProjects(res.data);
  }

  useEffect(() => { load(); }, []);

  async function createProject(e) {
    e.preventDefault();
    setError("");
    try {
      await api.post("/projects", form);
      setForm({ title: "", description: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create project");
    }
  }

  return (
    <div>
      <h1>Projects</h1>
      {user.role === "ADMIN" && (
        <form className="card form-row" onSubmit={createProject}>
          <input placeholder="Project title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <button className="primary">Create Project</button>
          {error && <p className="error">{error}</p>}
        </form>
      )}

      <div className="list">
        {projects.map(project => (
          <Link className="card item" to={`/projects/${project.id}`} key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description || "No description"}</p>
            <small>{project.task_count || 0} tasks • {project.member_count || 0} members</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
