import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role_id: 3,
  });

  const passwordRules = {
    length:
      form.password.length >= 8,

    uppercase:
      /[A-Z]/.test(
        form.password
      ),

    number:
      /[0-9]/.test(
        form.password
      ),

    special:
      /[!@#$%^&*(),.?":{}|<>]/.test(
        form.password
      ),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !form.full_name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError(
        "Please fill all fields"
      );
      return;
    }

    if (
      !passwordRules.length ||
      !passwordRules.uppercase ||
      !passwordRules.number ||
      !passwordRules.special
    ) {
      setError(
        "Password does not meet all requirements"
      );
      return;
    }

    if (
      form.password !==
      form.confirmPassword
    ) {
      setError(
        "Passwords do not match"
      );
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          full_name:
            form.full_name,
          email:
            form.email,
          password:
            form.password,
          role_id:
            form.role_id,
        }
      );

      alert(
        "Registration Successful"
      );

      navigate("/");
    } catch (error) {
      if (
        error.response
      ) {
        setError(
          error.response.data
            .message
        );
      } else {
        setError(
          "Cannot connect to backend"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">

      <div className="register-left">
        <h1>RBAC PRO</h1>

        <h2>
          Create Your Account
        </h2>

        <p>
          Secure registration with
          role-based access control.
        </p>
      </div>

      <div className="register-right">

        <div className="register-card">

          <h2>
            Register Account
          </h2>

          <p className="subtitle">
            Create your account
          </p>

          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

          <form
            onSubmit={
              handleSubmit
            }
          >
            <div className="input-group">
              <label>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter full name"
                value={
                  form.full_name
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    full_name:
                      e.target
                        .value,
                  })
                }
              />
            </div>

            <div className="input-group">
              <label>
                Email
              </label>

              <input
                type="email"
                placeholder="Enter email"
                value={
                  form.email
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    email:
                      e.target
                        .value,
                  })
                }
              />
            </div>

            <div className="input-group">
              <label>
                Password
              </label>

              <div className="password-box">
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Create password"
                  value={
                    form.password
                  }
                  onChange={(
                    e
                  ) =>
                    setForm({
                      ...form,
                      password:
                        e.target
                          .value,
                    })
                  }
                />

                <span
                  className="eye-btn"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "🙈"
                    : "👁"}
                </span>
              </div>
            </div>

            <div className="password-rules">
              <h4>
                Password Requirements
              </h4>

              <div
                className={
                  passwordRules.length
                    ? "valid"
                    : ""
                }
              >
                ✓ Minimum 8
                characters
              </div>

              <div
                className={
                  passwordRules.uppercase
                    ? "valid"
                    : ""
                }
              >
                ✓ One uppercase
                letter
              </div>

              <div
                className={
                  passwordRules.number
                    ? "valid"
                    : ""
                }
              >
                ✓ One number
              </div>

              <div
                className={
                  passwordRules.special
                    ? "valid"
                    : ""
                }
              >
                ✓ One special
                character
              </div>
            </div>

            <div className="input-group">
              <label>
                Confirm Password
              </label>

              <div className="password-box">
                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm password"
                  value={
                    form.confirmPassword
                  }
                  onChange={(
                    e
                  ) =>
                    setForm({
                      ...form,
                      confirmPassword:
                        e.target
                          .value,
                    })
                  }
                />

                <span
                  className="eye-btn"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword
                    ? "🙈"
                    : "👁"}
                </span>
              </div>
            </div>

            <div className="role-section">
              <label>
                Select Role
              </label>

              <select
                value={
                  form.role_id
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    role_id:
                      Number(
                        e.target
                          .value
                      ),
                  })
                }
              >
                <option value={1}>
                  Admin
                </option>

                <option value={2}>
                  Instructor
                </option>

                <option value={3}>
                  Student
                </option>
              </select>
            </div>

            <button
              type="submit"
              className="register-btn"
              disabled={
                loading
              }
            >
              {loading
                ? "Creating..."
                : "Create Account"}
            </button>

          </form>

          <div className="register-footer">
            Already have an
            account?
            <Link to="/">
              Login
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;