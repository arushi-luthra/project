DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS project_members;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'MEMBER') NOT NULL DEFAULT 'MEMBER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE project_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_project_member (project_id, user_id),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  assigned_to INT NOT NULL,
  created_by INT NOT NULL,
  status ENUM('TODO', 'IN_PROGRESS', 'DONE') NOT NULL DEFAULT 'TODO',
  due_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Passwords:
-- Admin@123 and Member@123
INSERT INTO users (name, email, password_hash, role) VALUES
('Admin User', 'admin@teamflow.com', '$2a$10$QYfULroPc2yYfO7Dqyxvgu/1F3s7wqvJqecfiLOwr4AsHupLhClXq', 'ADMIN'),
('Member User', 'member@teamflow.com', '$2a$10$QYfULroPc2yYfO7Dqyxvgu/1F3s7wqvJqecfiLOwr4AsHupLhClXq', 'MEMBER');

-- Note: Both demo users initially have password Admin@123 in this SQL seed.
-- You can signup fresh users from UI, or update password hash later.

INSERT INTO projects (title, description, created_by) VALUES
('Demo Launch Project', 'Sample project for assignment demonstration', 1);

INSERT INTO project_members (project_id, user_id) VALUES
(1, 1),
(1, 2);

INSERT INTO tasks (project_id, title, description, assigned_to, created_by, status, due_date) VALUES
(1, 'Prepare dashboard UI', 'Create task and dashboard screens', 2, 1, 'TODO', '2026-06-01'),
(1, 'Setup backend APIs', 'Create auth, project and task APIs', 1, 1, 'IN_PROGRESS', '2026-05-30');
