const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  updatePassword
} = require("../controllers/userController");

router.put(
  "/update-password",
  auth,
  updatePassword
);

module.exports = router;