import Navbar from "../components/Navbar";

function AdminDashboard() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>

        <h1>
          Welcome, {user?.full_name}
        </h1>

        <p>
          System Administration Dashboard
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "12px",
            }}
          >
            <h3>Total Users</h3>
            <h1>50</h1>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "12px",
            }}
          >
            <h3>Active Users</h3>
            <h1>40</h1>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "12px",
            }}
          >
            <h3>System Roles</h3>
            <h1>3</h1>
          </div>

        </div>

      </div>
    </>
  );
}

export default AdminDashboard;