// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { body, validationResult } = require("express-validator");

// const db = require("../db");

// const router = express.Router();


// // REGISTER
// router.post(
//   "/register",
//   [
//     body("name")
//       .isLength({ min: 20, max: 60 })
//       .withMessage("Name must be between 20 and 60 characters"),

//     body("address")
//       .isLength({ max: 400 })
//       .withMessage("Address max 400 characters"),

//     body("email")
//       .isEmail()
//       .withMessage("Invalid email"),

//     body("password")
//       .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/)
//       .withMessage(
//         "Password must be 8-16 chars with one uppercase and one special character"
//       ),

//     body("role")
//       .isIn(["ADMIN", "USER", "STORE_OWNER"])
//       .withMessage("Invalid role"),
//   ],
//   async (req, res) => {
//     const errors = validationResult(req);

//     if (!errors.isEmpty()) {
//       return res.status(400).json({
//         errors: errors.array(),
//       });
//     }

//     const { name, address, email, password, role } = req.body;

//     try {
//       const hashedPassword = await bcrypt.hash(password, 10);

//       const sql =
//         "INSERT INTO users (name, address, email, password, role) VALUES (?, ?, ?, ?, ?)";

//       db.query(
//         sql,
//         [name, address, email, hashedPassword, role],
//         (err, result) => {
//           if (err) {
//              console.log(err);

//   return res.status(500).json({
//     message: err.message,
//   });
//           }

//           res.status(201).json({
//             message: "User registered successfully",
//           });
//         }
//       );
//     } catch (error) {
//       res.status(500).json({
//         message: "Server error",
//       });
//     }
//   }
// );


// // LOGIN
// router.post("/login", (req, res) => {
//   const { email, password } = req.body;
// console.log(req.body)
//   const sql = "SELECT * FROM users WHERE email = ?";

//   db.query(sql, [email], async (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: "Server error",
//       });
//     }
// //console.log(result)
//     if (result.length === 0) {
//       return res.status(401).json({
//         message: "Invalid credentials",
//       });
//     }

//     const user = result[0];
// //console.log(user)
// //console.log(password)

//     const isMatch = await bcrypt.compare(password,user.password);
// //console.log(isMatch)
// //console.log(!isMatch)
//     //const isMatch1 = await bcrypt.compare("Ssss@12345", "$2b$10$TxgVumkEVkbe0lb4N9js1uGvUsAr3X.iRTx0Nb/l7.4k.NhDWvwDy");
// //console.log(isMatch1)

//     if (!isMatch) {
//       return res.status(401).json({
//         message: "Invalid credentials",
//       });
//     }

//     const token = jwt.sign(
//       {
//         id: user.id,
//         role: user.role,
//       },
//       "SECRET_KEY",
//       {
//         expiresIn: "1d",
//       }
//     );

//     res.json({
//       token,
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   });
// });

// module.exports = router;
const router = require("express").Router();

const {
  login,
  register
} = require("../controllers/authController");

router.post("/login", login);
router.post("/register", register);


module.exports = router;