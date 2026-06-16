const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// REGISTER
const register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      role_id,
    } = req.body;

    if (
      !full_name ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message:
          "Please fill all required fields",
      });
    }

    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, result) => {
        if (err) {
          return res.status(500).json({
            message: "Database Error",
          });
        }

        if (result.length > 0) {
          return res.status(400).json({
            message:
              "Email already exists",
          });
        }

        const hashedPassword =
          await bcrypt.hash(password, 10);

        const sql = `
          INSERT INTO users
          (
            full_name,
            email,
            password,
            role_id
          )
          VALUES (?, ?, ?, ?)
        `;

        db.query(
          sql,
          [
            full_name,
            email,
            hashedPassword,
            role_id || 3,
          ],
          (err) => {
            if (err) {
              return res.status(500).json({
                message:
                  "Registration Failed",
              });
            }

            res.status(201).json({
              message:
                "User Registered Successfully",
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// LOGIN
const login = (req, res) => {
  const { email, password } =
    req.body;

  if (!email || !password) {
    return res.status(400).json({
      message:
        "Email and Password are required",
    });
  }

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        return res.status(500).json({
          message:
            "Database Error",
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message:
            "User Not Found",
        });
      }

      const user = result[0];

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {
        return res.status(401).json({
          message:
            "Invalid Password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role_id: user.role_id,
        },
        "mysecretkey",
        {
          expiresIn: "1h",
        }
      );

      res.status(200).json({
        message:
          "Login Successful",
        token,
        user: {
          id: user.id,
          full_name:
            user.full_name,
          email: user.email,
          role_id:
            user.role_id,
          created_at:
            user.created_at,
        },
      });
    }
  );
};

// GET PROFILE
const getProfile = (req, res) => {
  const userId = req.user.id;

  db.query(
    `
    SELECT
      id,
      full_name,
      email,
      role_id,
      created_at
    FROM users
    WHERE id = ?
    `,
    [userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message:
            "Database Error",
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message:
            "User Not Found",
        });
      }

      res.json(result[0]);
    }
  );
};

// UPDATE PROFILE
const updateProfile = (
  req,
  res
) => {
  const userId = req.user.id;

  const {
    full_name,
    email,
  } = req.body;

  db.query(
    `
    UPDATE users
    SET
      full_name = ?,
      email = ?
    WHERE id = ?
    `,
    [full_name, email, userId],
    (err) => {
      if (err) {
        return res.status(500).json({
          message:
            "Update Failed",
        });
      }

      res.json({
        message:
          "Profile Updated Successfully",
      });
    }
  );
};

// FORGOT PASSWORD
const forgotPassword = (
  req,
  res
) => {
  const { email } = req.body;

  const resetToken =
    Math.random()
      .toString(36)
      .substring(2, 12);

  db.query(
    `
    INSERT INTO password_resets
    (
      email,
      reset_token
    )
    VALUES (?, ?)
    `,
    [email, resetToken],
    (err) => {
      if (err) {
        return res.status(500).json({
          message:
            "Failed To Generate Token",
        });
      }

      res.json({
        message:
          "Reset Token Generated",
        resetToken,
      });
    }
  );
};

// RESET PASSWORD
const resetPassword =
  async (req, res) => {
    const {
      email,
      token,
      newPassword,
    } = req.body;

    db.query(
      `
      SELECT *
      FROM password_resets
      WHERE email = ?
      AND reset_token = ?
      `,
      [email, token],
      async (
        err,
        result
      ) => {
        if (
          err ||
          result.length === 0
        ) {
          return res
            .status(400)
            .json({
              message:
                "Invalid Token",
            });
        }

        const hashedPassword =
          await bcrypt.hash(
            newPassword,
            10
          );

        db.query(
          `
          UPDATE users
          SET password = ?
          WHERE email = ?
          `,
          [
            hashedPassword,
            email,
          ],
          (err) => {
            if (err) {
              return res
                .status(500)
                .json({
                  message:
                    "Password Update Failed",
                });
            }

            res.json({
              message:
                "Password Reset Successful",
            });
          }
        );
      }
    );
  };

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
};