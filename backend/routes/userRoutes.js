const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
getUsers,
updateUser,
deleteUser,
} = require("../controllers/userController");

router.get(
"/",
verifyToken,
getUsers
);

router.put(
"/:id",
verifyToken,
updateUser
);

router.delete(
"/:id",
verifyToken,
deleteUser
);

module.exports = router;
