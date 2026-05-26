const router = require("express").Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  dashboardStats,
  addUser,
  addStore,
  getUsers,
  getUserById
} = require("../controllers/adminController");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  dashboardStats
);

router.post(
  "/add-user",
  authMiddleware,
  roleMiddleware("ADMIN"),
  addUser
);

router.post(
  "/add-store",
  authMiddleware,
  roleMiddleware("ADMIN"),
  addStore
);
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUsers
);


router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUserById
);

router.get("/users", (req, res) => {

  const {
    name = "",
    email = "",
    address = "",
    role = ""
  } = req.query;

  let sql = `
    SELECT *
    FROM users
    WHERE name LIKE ?
    AND email LIKE ?
    AND address LIKE ?
  `;

  let values = [
    `%${name}%`,
    `%${email}%`,
    `%${address}%`
  ];

  if (role !== "") {
    sql += ` AND role = ?`;
    values.push(role);
  }

  db.query(sql, values, (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Database Error"
      });
    }

    res.json(result);

  });

});

module.exports = router;
module.exports = router;