import express from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../config/db.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  let query;
  let params;

  if (req.user.role === "ADMIN") {
    query = `
      SELECT t.*, p.title AS project_title, u.name AS assigned_to_name
      FROM tasks t
      JOIN projects p ON t.project_id = p.id
      JOIN users u ON t.assigned_to = u.id
      WHERE p.created_by = ?
      ORDER BY t.due_date ASC
    `;
    params = [req.user.id];
  } else {
    query = `
      SELECT t.*, p.title AS project_title, u.name AS assigned_to_name
      FROM tasks t
      JOIN projects p ON t.project_id = p.id
      JOIN users u ON t.assigned_to = u.id
      WHERE t.assigned_to = ?
      ORDER BY t.due_date ASC
    `;
    params = [req.user.id];
  }

  const [tasks] = await pool.query(query, params);
  res.json(tasks);
});

router.post(
  "/",
  requireAdmin,
  [
    body("projectId").isInt(),
    body("title").trim().isLength({ min: 2 }),
    body("description").optional().trim(),
    body("assignedToId").isInt(),
    body("dueDate").isISO8601()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Invalid input", errors: errors.array() });
    }

    const { projectId, title, description, assignedToId, dueDate } = req.body;

    const [projectRows] = await pool.query(
      "SELECT id FROM projects WHERE id = ? AND created_by = ?",
      [projectId, req.user.id]
    );

    if (!projectRows.length) {
      return res.status(404).json({ message: "Project not found or not owned by you" });
    }

    const [memberRows] = await pool.query(
      "SELECT id FROM project_members WHERE project_id = ? AND user_id = ?",
      [projectId, assignedToId]
    );

    if (!memberRows.length) {
      return res.status(400).json({ message: "Assigned user must be a project member" });
    }

    const [result] = await pool.query(
      `
      INSERT INTO tasks (project_id, title, description, assigned_to, created_by, due_date)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [projectId, title, description || null, assignedToId, req.user.id, dueDate]
    );

    res.status(201).json({
      id: result.insertId,
      projectId,
      title,
      description,
      assignedToId,
      dueDate,
      status: "TODO"
    });
  }
);

router.patch(
  "/:id/status",
  [body("status").isIn(["TODO", "IN_PROGRESS", "DONE"])],
  async (req, res) => {
    const taskId = Number(req.params.id);
    const { status } = req.body;

    const [taskRows] = await pool.query(
      `
      SELECT t.*, p.created_by
      FROM tasks t
      JOIN projects p ON t.project_id = p.id
      WHERE t.id = ?
      `,
      [taskId]
    );

    if (!taskRows.length) {
      return res.status(404).json({ message: "Task not found" });
    }

    const task = taskRows[0];
    const isAdminOwner = req.user.role === "ADMIN" && task.created_by === req.user.id;
    const isAssignedMember = task.assigned_to === req.user.id;

    if (!isAdminOwner && !isAssignedMember) {
      return res.status(403).json({ message: "You cannot update this task" });
    }

    await pool.query(
      "UPDATE tasks SET status = ? WHERE id = ?",
      [status, taskId]
    );

    res.json({ message: "Task status updated", id: taskId, status });
  }
);

router.delete("/:id", requireAdmin, async (req, res) => {
  const taskId = Number(req.params.id);

  const [taskRows] = await pool.query(
    `
    SELECT t.id
    FROM tasks t
    JOIN projects p ON t.project_id = p.id
    WHERE t.id = ? AND p.created_by = ?
    `,
    [taskId, req.user.id]
  );

  if (!taskRows.length) {
    return res.status(404).json({ message: "Task not found or not owned by you" });
  }

  await pool.query("DELETE FROM tasks WHERE id = ?", [taskId]);

  res.json({ message: "Task deleted" });
});

export default router;
