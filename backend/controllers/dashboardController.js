const db = require("../config/db");

const adminDashboard = (req, res) => {
  res.json({
    message: "Welcome Admin Dashboard",
  });
};

const instructorDashboard = (req, res) => {
  res.json({
    message: "Welcome Instructor Dashboard",
  });
};

const studentDashboard = (req, res) => {
  res.json({
    message: "Welcome Student Dashboard",
  });
};

const dashboardStats = (req, res) => {
  const stats = {};

  db.query(
    "SELECT COUNT(*) AS totalUsers FROM users",
    (err, totalResult) => {
      if (err) return res.status(500).json(err);

      stats.totalUsers = totalResult[0].totalUsers;

      db.query(
        `
        SELECT r.role_name, COUNT(u.id) AS count
        FROM roles r
        LEFT JOIN users u ON r.id = u.role_id
        GROUP BY r.id
        `,
        (err, roleResult) => {
          if (err) return res.status(500).json(err);

          stats.usersByRole = roleResult;

          db.query(
            `
            SELECT id, full_name, email, created_at
            FROM users
            ORDER BY created_at DESC
            LIMIT 5
            `,
            (err, recentResult) => {
              if (err) return res.status(500).json(err);

              stats.recentUsers = recentResult;

              res.json(stats);
            }
          );
        }
      );
    }
  );
};

module.exports = {
  adminDashboard,
  instructorDashboard,
  studentDashboard,
  dashboardStats,
};