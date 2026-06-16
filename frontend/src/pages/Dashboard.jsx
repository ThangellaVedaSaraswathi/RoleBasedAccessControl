import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setDashboardData(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div
          style={{
            textAlign: "center",
            padding: "50px",
          }}
        >
          <h2>Loading Dashboard...</h2>
        </div>
      </>
    );
  }

  const students =
    dashboardData.usersByRole.find(
      (r) => r.role_name === "Student"
    )?.count || 0;

  const instructors =
    dashboardData.usersByRole.find(
      (r) =>
        r.role_name === "Instructor"
    )?.count || 0;

  const admins =
    dashboardData.usersByRole.find(
      (r) => r.role_name === "Admin"
    )?.count || 0;

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-header">
          <h1>
            Dashboard Overview
          </h1>

          <p>
            Welcome to RBAC Admin Dashboard
          </p>
        </div>

        <div className="cards">

          <div
            className="card total-users"
            onClick={() =>
              navigate("/users")
            }
          >
            <h3>Total Users</h3>
            <p>
              {dashboardData.totalUsers}
            </p>
          </div>

          <div className="card students">
            <h3>Students</h3>
            <p>{students}</p>
          </div>

          <div className="card instructors">
            <h3>Instructors</h3>
            <p>{instructors}</p>
          </div>

          <div className="card admins">
            <h3>Admins</h3>
            <p>{admins}</p>
          </div>

        </div>

        <div className="quick-actions">

          <button
            onClick={() =>
              navigate("/users")
            }
          >
            Manage Users
          </button>

          <button
            onClick={() =>
              navigate("/profile")
            }
          >
            My Profile
          </button>

        </div>

        <div className="progress-container">

          <h2>User Distribution</h2>

          <div className="progress-item">
            <span>
              Students ({students})
            </span>

            <div className="progress-bar">
              <div
                className="progress-fill student-fill"
                style={{
                  width: `${
                    (students /
                      dashboardData.totalUsers) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="progress-item">
            <span>
              Instructors ({instructors})
            </span>

            <div className="progress-bar">
              <div
                className="progress-fill instructor-fill"
                style={{
                  width: `${
                    (instructors /
                      dashboardData.totalUsers) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="progress-item">
            <span>
              Admins ({admins})
            </span>

            <div className="progress-bar">
              <div
                className="progress-fill admin-fill"
                style={{
                  width: `${
                    (admins /
                      dashboardData.totalUsers) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>

        </div>

        <div className="recent-users">

          <h2>Recent Users</h2>

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Created At</th>
              </tr>
            </thead>

            <tbody>

              {dashboardData.recentUsers.map(
                (user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>

                    <td>
                      {user.full_name}
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>
                      {new Date(
                        user.created_at
                      ).toLocaleString()}
                    </td>
                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Dashboard;