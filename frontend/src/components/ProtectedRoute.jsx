import { Navigate } from "react-router-dom";

function ProtectedRoute({
children,
allowedRoles,
}) {
const token =
localStorage.getItem("token");

const userData =
localStorage.getItem("user");

const user = userData
? JSON.parse(userData)
: null;

if (!token) {
return <Navigate to="/" />;
}

if (
allowedRoles &&
!allowedRoles.includes(
user?.role_id
)
) {
return (
<h1
style={{
textAlign: "center",
marginTop: "100px",
color: "red",
}}
>
Access Denied </h1>
);
}

return children;
}

export default ProtectedRoute;
