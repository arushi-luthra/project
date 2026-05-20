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
      SELECT p.*,
      COUNT(DISTINCT pm.user_id) AS member_count,
      COUNT(DISTINCT t.id) AS task_count
      FROM projects p
      LEFT JOIN project_members pm ON p.id = pm.project_id
      LEFT JOIN tasks t ON p.id = t.project_id
      WHERE p.created_by = ?
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `;
    params = [req.user.id];
  } else {
    query = `
      SELECT p.*,
      COUNT(DISTINCT pm2.user_id) AS member_count,
      COUNT(DISTINCT t.id) AS task_count
      FROM projects p
      JOIN project_members pm ON p.id = pm.project_id
      LEFT JOIN project_members pm2 ON p.id = pm2.project_id
      LEFT JOIN tasks t ON p.id = t.project_id
      WHERE pm.user_id = ?
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `;
    params = [req.user.id];
  }

  const [projects] = await pool.query(query, params);
  res.json(projects);
});

router.post(
  "/",
  requireAdmin,
  [
    body("title").trim().isLength({ min: 2 }),
    body("description").optional().trim()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Invalid input", errors: errors.array() });
    }

    const { title, description } = req.body;

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const [result] = await connection.query(
        "INSERT INTO projects (title, description, created_by) VALUES (?, ?, ?)",
        [title, description || null, req.user.id]
      );

      await connection.query(
        "INSERT INTO project_members (project_id, user_id) VALUES (?, ?)",
        [result.insertId, req.user.id]
      );

      await connection.commit();

      res.status(201).json({
        id: result.insertId,
        title,
        description,
        created_by: req.user.id
      });
    } catch (error) {
      await connection.rollback();
      res.status(500).json({ message: "Could not create project" });
    } finally {
      connection.release();
    }
  }
);

router.get("/:id", async (req, res) => {
  const projectId = Number(req.params.id);

  const [projectRows] = await pool.query(
    "SELECT * FROM projects WHERE id = ?",
    [projectId]
  );

  if (!projectRows.length) {
    return res.status(404).json({ message: "Project not found" });
  }

  const project = projectRows[0];

  const [accessRows] = await pool.query(
    "SELECT id FROM project_members WHERE project_id = ? AND user_id = ?",
    [projectId, req.user.id]
  );

  if (project.created_by !== req.user.id && !accessRows.length) {
    return res.status(403).json({ message: "You do not have access to this project" });
  }

  const [members] = await pool.query(
    `
    SELECT u.id, u.name, u.email, u.role
    FROM project_members pm
    JOIN users u ON pm.user_id = u.id
    WHERE pm.project_id = ?
    `,
    [projectId]
  );

  const [tasks] = await pool.query(
    `
    SELECT t.*, u.name AS assigned_to_name, u.email AS assigned_to_email
    FROM tasks t
    JOIN users u ON t.assigned_to = u.id
    WHERE t.project_id = ?
    ORDER BY t.due_date ASC
    `,
    [projectId]
  );

  res.json({ ...project, members, tasks });
});

router.post(
  "/:id/members",
  requireAdmin,
  [body("email").isEmail().normalizeEmail()],
  async (req, res) => {
    const projectId = Number(req.params.id);
    const { email } = req.body;

    const [projectRows] = await pool.query(
      "SELECT * FROM projects WHERE id = ? AND created_by = ?",
      [projectId, req.user.id]
    );

    if (!projectRows.length) {
      return res.status(404).json({ message: "Project not found or not owned by you" });
    }

    const [userRows] = await pool.query(
      "SELECT id, name, email, role FROM users WHERE email = ?",
      [email]
    );

    if (!userRows.length) {
      return res.status(404).json({ message: "User with this email not found" });
    }

    const user = userRows[0];

    await pool.query(
      "INSERT IGNORE INTO project_members (project_id, user_id) VALUES (?, ?)",
      [projectId, user.id]
    );

    res.status(201).json({ message: "Member added successfully", user });
  }
);

export default router;
