import {
  Link,
  useNavigate,
} from "react-router-dom";

function Navbar() {

  const navigate =
    useNavigate();

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const roleId =
    user?.role_id;

  const handleLogout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    navigate("/");
  };

  return (
    <nav
      style={{
        background:"#0f172a",
        padding:"15px 40px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
      }}
    >

      <h2
        style={{
          color:"white"
        }}
      >
        RBAC PRO
      </h2>

      <div
        style={{
          display:"flex",
          gap:"20px",
          alignItems:"center",
        }}
      >

        <span
          onClick={() =>
            navigate("/profile")
          }
          style={{
            color:"white",
            cursor:"pointer",
            fontWeight:"600",
          }}
        >
          {user?.full_name}
        </span>

        <button
          onClick={handleLogout}
          style={{
            background:"#ef4444",
            border:"none",
            color:"white",
            padding:"10px 18px",
            borderRadius:"8px",
            cursor:"pointer",
          }}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;