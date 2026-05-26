// const db = require("../config/db");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// exports.login = (req, res) => {

//   const { email, password } = req.body;

//   const sql = `
//     SELECT * FROM users
//     WHERE email = ?
//     AND role = 'USER'
//   `;

//   db.query(sql, [email], async (err, result) => {

//     if (err) {
//       return res.status(500).json(err);
//     }

//     if (result.length === 0) {
//       return res.status(401).json({
//         message: "User not found"
//       });
//     }

//     const user = result[0];

//     const isMatch = await bcrypt.compare(
//       password,
//       user.password
//     );

//     if (!isMatch) {

//       return res.status(401).json({
//         message: "Invalid password"
//       });

//     }

//     const token = jwt.sign(
//       {
//         id: user.id,
//         role: user.role
//       },
//       "SECRET_KEY",
//       {
//         expiresIn: "1d"
//       }
//     );

//     res.json({
//       token,
//       user
//     });

//   });
// };


// exports.ownerLogin = (req, res) => {

//   const { email, password } = req.body;

//   const sql = `
//     SELECT * FROM users
//     WHERE email = ?
//     AND role = 'OWNER'
//   `;

//   db.query(sql, [email], async (err, result) => {

//     if (err) {
//       return res.status(500).json(err);
//     }

//     if (result.length === 0) {

//       return res.status(401).json({
//         message: "Owner not found"
//       });

//     }

//     const owner = result[0];

//     const isMatch = await bcrypt.compare(
//       password,
//       owner.password
//     );

//     if (!isMatch) {

//       return res.status(401).json({
//         message: "Invalid password"
//       });

//     }

//     const token = jwt.sign(
//       {
//         id: owner.id,
//         role: owner.role
//       },
//       "SECRET_KEY",
//       {
//         expiresIn: "1d"
//       }
//     );

//     res.json({
//       token,
//       owner
//     });

//   });
// };
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {

  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {

      if (result.length === 0) {

        return res.status(401).json({
          message: "User not found"
        });

      }

      const user = result[0];

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {

        return res.status(401).json({
          message: "Invalid password"
        });

      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        "SECRET_KEY",
        {
          expiresIn: "1d"
        }
      );

      res.json({
        token,
        role: user.role,
        user
      });

    }
  );
};
exports.register = async (req, res) => {

  const {
    name,
    email,
    password,
    address
  } = req.body;

  const hashedPassword = await bcrypt.hash(
    password,
    10
  );

  db.query(
    `
    INSERT INTO users
    (name,email,password,address,role)

    VALUES(?,?,?,?,?)
    `,
    [
      name,
      email,
      hashedPassword,
      address,
      "USER"
    ],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "User registered"
      });

    }
  );
};