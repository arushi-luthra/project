import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [memberEmail, setMemberEmail] = useState("");
  const [taskForm, setTaskForm] = useState({ title: "", description: "", assignedToId: "", dueDate: "" });
  const [message, setMessage] = useState("");
  const user = JSON.parse(localStorage.getItem("teamflow_user") || "{}");

  async function load() {
    const res = await api.get(`/projects/${id}`);
    setProject(res.data);
  }

  useEffect(() => { load(); }, [id]);

  async function addMember(e) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post(`/projects/${id}/members`, { email: memberEmail });
      setMemberEmail("");
      setMessage("Member added successfully");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not add member");
    }
  }

  async function createTask(e) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/tasks", {
        projectId: Number(id),
        title: taskForm.title,
        description: taskForm.description,
        assignedToId: Number(taskForm.assignedToId),
        dueDate: taskForm.dueDate
      });
      setTaskForm({ title: "", description: "", assignedToId: "", dueDate: "" });
      setMessage("Task created successfully");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not create task");
    }
  }

  async function updateStatus(taskId, status) {
    await api.patch(`/tasks/${taskId}/status`, { status });
    load();
  }

  if (!project) return <p>Loading...</p>;

  return (
    <div>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      {message && <p className="notice">{message}</p>}

      <div className="two-col">
        <section className="card">
          <h2>Members</h2>
          {project.members.map(m => (
            <p key={m.id}>{m.name} - {m.email} <span className="pill">{m.role}</span></p>
          ))}

          {user.role === "ADMIN" && (
            <form onSubmit={addMember} className="stack">
              <input placeholder="Member email" value={memberEmail} onChange={e => setMemberEmail(e.target.value)} />
              <button className="primary">Add Member</button>
            </form>
          )}
        </section>

        {user.role === "ADMIN" && (
          <section className="card">
            <h2>Create Task</h2>
            <form onSubmit={createTask} className="stack">
              <input placeholder="Task title" value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} />
              <input placeholder="Description" value={taskForm.description} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} />
              <select value={taskForm.assignedToId} onChange={e => setTaskForm({ ...taskForm, assignedToId: e.target.value })}>
                <option value="">Assign to</option>
                {project.members.map(m => <option value={m.id} key={m.id}>{m.name}</option>)}
              </select>
              <input type="date" value={taskForm.dueDate} onChange={e => setTaskForm({ ...taskForm, dueDate: e.target.value })} />
              <button className="primary">Create Task</button>
            </form>
          </section>
        )}
      </div>

      <h2>Tasks</h2>
      <div className="list">
        {project.tasks.map(task => (
          <div className="card item" key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Assigned to: <b>{task.assigned_to_name}</b></p>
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
