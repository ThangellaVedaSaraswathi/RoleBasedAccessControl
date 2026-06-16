const express = require("express");
const cors = require("cors");

// Database Connection
require("./config/db");

const app = express();

// =======================
// MIDDLEWARES
// =======================

app.use(
  cors({
    origin: "*",
    methods: [
      "GET",
      "POST",
      "PUT",
      "DELETE",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =======================
// TEST ROUTE
// =======================

app.get("/", (req, res) => {
  res.status(200).send("Backend Running...");
});

// =======================
// ROUTES
// =======================

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/users",
  require("./routes/userRoutes")
);

app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);

// =======================
// 404 ROUTE
// =======================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// =======================
// GLOBAL ERROR HANDLER
// =======================

app.use(
  (err, req, res, next) => {
    console.error(
      "Server Error:",
      err
    );

    res.status(500).json({
      success: false,
      message:
        "Internal Server Error",
    });
  }
);

// =======================
// SERVER START
// =======================

const PORT = 5000;

app.listen(
  PORT,
  "0.0.0.0",
  () => {
    console.log(
      "================================="
    );
    console.log(
      `🚀 Server Running On Port ${PORT}`
    );
    console.log(
      "================================="
    );
  }
);