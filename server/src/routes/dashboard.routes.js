import express from "express";
import { pool } from "../config/db.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  let whereClause;
  let params;

  if (req.user.role === "ADMIN") {
    whereClause = "p.created_by = ?";
    params = [req.user.id];
  } else {
    whereClause = "t.assigned_to = ?";
    params = [req.user.id];
  }

  const [summaryRows] = await pool.query(
    `
    SELECT
      COUNT(t.id) AS totalTasks,
      SUM(CASE WHEN t.status = 'DONE' THEN 1 ELSE 0 END) AS completedTasks,
      SUM(CASE WHEN t.status != 'DONE' THEN 1 ELSE 0 END) AS pendingTasks,
      SUM(CASE WHEN t.status != 'DONE' AND t.due_date < CURDATE() THEN 1 ELSE 0 END) AS overdueTasks
    FROM tasks t
    JOIN projects p ON t.project_id = p.id
    WHERE ${whereClause}
    `,
    params
  );

  const [projectRows] = await pool.query(
    `
    SELECT
      p.id AS projectId,
      p.title AS projectTitle,
      COUNT(t.id) AS total,
      SUM(CASE WHEN t.status = 'DONE' THEN 1 ELSE 0 END) AS done
    FROM projects p
    JOIN tasks t ON p.id = t.project_id
    WHERE ${whereClause}
    GROUP BY p.id, p.title
    `,
    params
  );

  const summary = summaryRows[0];

  const projectProgress = projectRows.map(row => ({
    projectId: row.projectId,
    projectTitle: row.projectTitle,
    total: Number(row.total),
    done: Number(row.done || 0),
    progress: row.total ? Math.round((Number(row.done || 0) / Number(row.total)) * 100) : 0
  }));

  res.json({
    totalTasks: Number(summary.totalTasks || 0),
    completedTasks: Number(summary.completedTasks || 0),
    pendingTasks: Number(summary.pendingTasks || 0),
    overdueTasks: Number(summary.overdueTasks || 0),
    projectProgress
  });
});

export default router;
