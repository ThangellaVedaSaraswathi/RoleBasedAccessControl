import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Profile.css";

function Profile() {
  const userData =
    localStorage.getItem("user");

  const user = userData
    ? JSON.parse(userData)
    : null;

  const [fullName, setFullName] =
    useState(user?.full_name || "");

  const [email, setEmail] =
    useState(user?.email || "");

  const [loading, setLoading] =
    useState(false);

  const getRoleName = (roleId) => {
    if (roleId === 1) return "Admin";
    if (roleId === 2)
      return "Instructor";
    return "Student";
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      const token =
        localStorage.getItem(
          "token"
        );

      await axios.put(
        "http://localhost:5000/api/auth/profile",
        {
          full_name: fullName,
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = {
        ...user,
        full_name: fullName,
        email,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      alert(
        "Profile Updated Successfully"
      );
    } catch (error) {
      console.log(error);

      alert(
        "Profile Update Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="profile-page">
          <h2>No User Data Found</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="profile-page">
        <div className="profile-card">

          <div className="profile-header">

            <div className="avatar">
              {user.full_name
                ?.charAt(0)
                ?.toUpperCase()}
            </div>

            <div className="profile-info">
              <h1>
                {user.full_name}
              </h1>

              <p>{user.email}</p>

              <span
                className={`role-badge ${
                  user.role_id === 1
                    ? "admin"
                    : user.role_id === 2
                    ? "instructor"
                    : "student"
                }`}
              >
                {getRoleName(
                  user.role_id
                )}
              </span>
            </div>

          </div>

          <div className="profile-body">

            <h2 className="section-title">
              Personal Information
            </h2>

            <div className="form-row">

              <div className="form-group">
                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) =>
                    setFullName(
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="form-group">
                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                />
              </div>

            </div>

            <h2 className="section-title">
              Account Information
            </h2>

            <div className="info-grid">

              <div className="info-card">
                <h4>User ID</h4>
                <p>{user.id}</p>
              </div>

              <div className="info-card">
                <h4>Role</h4>
                <p>
                  {getRoleName(
                    user.role_id
                  )}
                </p>
              </div>

              <div className="info-card">
                <h4>Status</h4>
                <p className="active">
                  Active
                </p>
              </div>

              <div className="info-card">
                <h4>Created On</h4>
                <p>
                  {new Date(
                    user.created_at
                  ).toLocaleDateString()}
                </p>
              </div>

            </div>

            <button
              className="save-btn"
              onClick={
                handleUpdate
              }
              disabled={loading}
            >
              {loading
                ? "Updating..."
                : "Save Changes"}
            </button>

          </div>

        </div>
      </div>
    </>
  );
}

export default Profile;