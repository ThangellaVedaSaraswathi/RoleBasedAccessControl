import Navbar from "../components/Navbar";

function StudentDashboard() {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  return (
    <>
      <Navbar />

      <div
        style={{
          padding:"30px",
        }}
      >

        <h1>
          Student Dashboard
        </h1>

        <h3>
          Welcome,
          {user?.full_name}
        </h3>

        <div
          style={{
            display:"flex",
            gap:"20px",
            marginTop:"30px",
          }}
        >

          <div
            style={{
              background:"white",
              padding:"20px",
              borderRadius:"12px",
              width:"250px",
            }}
          >
            <h3>
              Assignments
            </h3>

            <p>
              View Assignments
            </p>
          </div>

          <div
            style={{
              background:"white",
              padding:"20px",
              borderRadius:"12px",
              width:"250px",
            }}
          >
            <h3>
              Progress
            </h3>

            <p>
              Track Progress
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default StudentDashboard;