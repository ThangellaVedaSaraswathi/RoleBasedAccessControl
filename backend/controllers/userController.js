const db = require("../config/db");

// GET ALL USERS
const getUsers = (req, res) => {
const sql = `     SELECT
      u.id,
      u.full_name,
      u.email,
      u.role_id,
      r.role_name,
      u.created_at
    FROM users u
    JOIN roles r ON u.role_id = r.id
  `;

db.query(sql, (err, result) => {
if (err) {
return res.status(500).json(err);
}


res.json(result);


});
};

// UPDATE USER
const updateUser = (req, res) => {
const { id } = req.params;

const {
full_name,
email,
role_id,
} = req.body;

const sql = `     UPDATE users
    SET
      full_name = ?,
      email = ?,
      role_id = ?
    WHERE id = ?
  `;

db.query(
sql,
[full_name, email, role_id, id],
(err, result) => {
if (err) {
return res.status(500).json(err);
}


  res.json({
    message:
      "User Updated Successfully",
  });
}


);
};

// DELETE USER
const deleteUser = (req, res) => {
const { id } = req.params;

const sql =
"DELETE FROM users WHERE id = ?";

db.query(
sql,
[id],
(err, result) => {
if (err) {
return res.status(500).json(err);
}


  if (
    result.affectedRows === 0
  ) {
    return res
      .status(404)
      .json({
        message:
          "User Not Found",
      });
  }

  res.json({
    message:
      "User Deleted Successfully",
  });
}


);
};

module.exports = {
getUsers,
updateUser,
deleteUser,
};
