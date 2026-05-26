const express = require("express");
const bcrypt = require("bcryptjs");
const { body, validationResult } = require("express-validator");

const db = require("../db");

const router = express.Router();

router.put(
  "/update-password",

  [
    body("email")
      .isEmail()
      .withMessage("Invalid email"),

    body("oldPassword")
      .notEmpty()
      .withMessage("Old password is required"),

    body("newPassword")
      .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
      .withMessage(
        "Password must be 8-16 characters with one uppercase letter and one special character"
      ),
  ],

  async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

      return res.status(400).json({
        errors: errors.array(),
      });
    }

    const {
      email,
      oldPassword,
      newPassword,
    } = req.body;

    try {

      const sql =
        "SELECT * FROM users WHERE email = ?";

      db.query(sql, [email], async (err, result) => {

        if (err) {

          return res.status(500).json({
            message: "Server error",
          });
        }

        if (result.length === 0) {

          return res.status(404).json({
            message: "User not found",
          });
        }

        const user = result[0];

        // CHECK OLD PASSWORD
        const isMatch = await bcrypt.compare(
          oldPassword,
          user.password
        );

        if (!isMatch) {

          return res.status(401).json({
            message: "Old password incorrect",
          });
        }

        // HASH NEW PASSWORD
        const hashedPassword =
          await bcrypt.hash(newPassword, 10);

        // UPDATE PASSWORD
        const updateSql =
          "UPDATE users SET password = ? WHERE email = ?";

        db.query(
          updateSql,
          [hashedPassword, email],
          (err, result) => {

            if (err) {

              return res.status(500).json({
                message: "Password update failed",
              });
            }

            res.json({
              message:
                "Password updated successfully",
            });
          }
        );
      });

    } catch (error) {

      res.status(500).json({
        message: "Server error",
      });
    }
  }
);

module.exports = router;