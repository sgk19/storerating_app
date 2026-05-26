//update password
const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.updatePassword = async (req, res) => {

  const { oldPassword, newPassword } = req.body;

  db.query(
    "SELECT * FROM users WHERE id = ?",
    [req.user.id],
    async (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      const user = result[0];

      const isMatch = await bcrypt.compare(
        oldPassword,
        user.password
      );

      if (!isMatch) {

        return res.status(400).json({
          message: "Old password incorrect"
        });

      }

      const hashedPassword = await bcrypt.hash(
        newPassword,
        10
      );

      db.query(
        `
        UPDATE users
        SET password = ?
        WHERE id = ?
        `,
        [hashedPassword, req.user.id],
        (err) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            message: "Password updated"
          });

        }
      );

    }
  );
};