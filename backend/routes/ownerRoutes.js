const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  getOwnerDashboard,
  getUsersWhoRated
} = require("../controllers/ownerController");

router.get(
  "/dashboard",
  auth,
  getOwnerDashboard
);

router.get(
  "/ratings",
  auth,
  getUsersWhoRated
);

module.exports = router;