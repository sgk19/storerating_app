const db = require("../config/db");
const bcrypt = require("bcryptjs");

// Dashboard Statistics
exports.dashboardStats = (req, res) => {

  const sql = `
    SELECT
      (SELECT COUNT(*) FROM users)
      AS total_users,

      (SELECT COUNT(*) FROM stores)
      AS total_stores,

      (SELECT COUNT(*) FROM ratings)
      AS total_ratings
  `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result[0]);

  });
};

// Add User / Admin / Owner
exports.addUser = async (req, res) => {

  const {
    name,
    email,
    password,
    address,
    role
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
      role
    ],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "User added"
      });

    }
  );
};

// Add Store
exports.addStore = (req, res) => {

  const {
    name,
    address,
    owner_id
  } = req.body;

  db.query(
    `
    INSERT INTO stores
    (name,address,owner_id)

    VALUES(?,?,?)
    `,
    [
      name,
      address,
      owner_id
    ],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Store added"
      });

    }
  );
};



// Get Users + Filters
exports.getUsers = (req, res) => {

  const {
    name="",
    email="",
    address="",
    role=""
  } = req.query;

  const sql = `
    SELECT
      users.*,

      ROUND(AVG(ratings.rating),1)
      AS owner_rating

    FROM users

    LEFT JOIN stores
    ON users.id = stores.owner_id

    LEFT JOIN ratings
    ON stores.id = ratings.store_id

    WHERE
      users.name LIKE ?
      AND users.email LIKE ?
      AND users.address LIKE ?
      AND users.role LIKE ?

    GROUP BY users.id
  `;

  db.query(
    sql,
    [
      `%${name}%`,
      `%${email}%`,
      `%${address}%`,
      `%${role}%`
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );
};

// Get Single User Details
exports.getUserById = (req, res) => {

  const id = req.params.id;

  const sql = `
    SELECT
      users.*,

      ROUND(AVG(ratings.rating),1)
      AS owner_rating

    FROM users

    LEFT JOIN stores
    ON users.id = stores.owner_id

    LEFT JOIN ratings
    ON stores.id = ratings.store_id

    WHERE users.id = ?

    GROUP BY users.id
  `;

  db.query(
    sql,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result[0]);

    }
  );
};