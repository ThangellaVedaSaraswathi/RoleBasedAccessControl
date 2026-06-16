import Navbar from "../components/Navbar";

function InstructorDashboard() {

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
          Instructor Dashboard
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
              Courses
            </h3>

            <p>
              Manage Courses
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
              Students
            </h3>

            <p>
              View Students
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default InstructorDashboard;