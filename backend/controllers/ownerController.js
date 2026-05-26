const db = require("../config/db");

exports.getOwnerDashboard = (req, res) => {

  const ownerId = req.user.id;

  const sql = `
    SELECT
      stores.id AS store_id,
      stores.name AS store_name,
      stores.address,

      ROUND(AVG(ratings.rating),1)
      AS average_rating

    FROM stores

    LEFT JOIN ratings
    ON stores.id = ratings.store_id

    WHERE stores.owner_id = ?

    GROUP BY stores.id
  `;

  db.query(
    sql,
    [ownerId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result[0]);

    }
  );
};

exports.getUsersWhoRated = (req, res) => {

  const ownerId = req.user.id;

  const sql = `
    SELECT
      users.id,
      users.name,
      users.email,
      ratings.rating,
      ratings.created_at

    FROM ratings

    JOIN users
    ON ratings.user_id = users.id

    JOIN stores
    ON ratings.store_id = stores.id

    WHERE stores.owner_id = ?
  `;

  db.query(
    sql,
    [ownerId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );
};