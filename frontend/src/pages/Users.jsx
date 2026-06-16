import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const fetchUsers = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this user?"
      );

    if (!confirmDelete) return;

    try {
      const token =
        localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = async (user) => {
    const full_name = prompt(
      "Full Name",
      user.full_name
    );

    if (!full_name) return;

    const email = prompt(
      "Email",
      user.email
    );

    if (!email) return;

    const role_id = prompt(
      "Role (1=Admin,2=Instructor,3=Student)",
      user.role_id
    );

    try {
      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/users/${user.id}`,
        {
          full_name,
          email,
          role_id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers =
    users.filter(
      (user) =>
        user.full_name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.email
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  const getRoleColor = (role) => {
    if (role === "Admin")
      return "#dc2626";

    if (role === "Instructor")
      return "#2563eb";

    return "#16a34a";
  };

  return (
    <div
      style={{
        background: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1>
          Users Management
        </h1>

        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            width: "300px",
            padding: "10px",
            marginTop: "15px",
            marginBottom: "20px",
            borderRadius: "8px",
            border:
              "1px solid #ccc",
          }}
        />

        {loading ? (
          <h2>
            Loading Users...
          </h2>
        ) : (
          <div
            style={{
              background:
                "white",
              borderRadius:
                "12px",
              overflow:
                "hidden",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse:
                  "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    background:
                      "#e2e8f0",
                  }}
                >
                  <th>
                    ID
                  </th>
                  <th>
                    Name
                  </th>
                  <th>
                    Email
                  </th>
                  <th>
                    Role
                  </th>
                  <th>
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map(
                  (user) => (
                    <tr
                      key={
                        user.id
                      }
                    >
                      <td>
                        {
                          user.id
                        }
                      </td>

                      <td>
                        {
                          user.full_name
                        }
                      </td>

                      <td>
                        {
                          user.email
                        }
                      </td>

                      <td>
                        <span
                          style={{
                            background:
                              getRoleColor(
                                user.role_name
                              ),
                            color:
                              "white",
                            padding:
                              "5px 10px",
                            borderRadius:
                              "15px",
                          }}
                        >
                          {
                            user.role_name
                          }
                        </span>
                      </td>

                      <td>
                        <button
                          onClick={() =>
                            handleEdit(
                              user
                            )
                          }
                          style={{
                            marginRight:
                              "10px",
                            background:
                              "#2563eb",
                            color:
                              "white",
                            border:
                              "none",
                            padding:
                              "8px 12px",
                            borderRadius:
                              "5px",
                            cursor:
                              "pointer",
                          }}
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              user.id
                            )
                          }
                          style={{
                            background:
                              "#dc2626",
                            color:
                              "white",
                            border:
                              "none",
                            padding:
                              "8px 12px",
                            borderRadius:
                              "5px",
                            cursor:
                              "pointer",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;