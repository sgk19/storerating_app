const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  getStores,
  submitRating
} = require("../controllers/storeController");

router.get(
  "/",
  auth,
  getStores
);

router.post(
  "/rate",
  auth,
  submitRating
);

module.exports = router;