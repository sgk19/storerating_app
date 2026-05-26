//get all stores + search
const db = require("../config/db");

exports.getStores = (req, res) => {

  const search = req.query.search || "";

  const sql = `
    SELECT
      stores.id,
      stores.name,
      stores.address,

      ROUND(AVG(ratings.rating),1)
      AS overall_rating,

      (
        SELECT rating
        FROM ratings
        WHERE ratings.store_id = stores.id
        AND ratings.user_id = ?
      ) AS user_rating

    FROM stores

    LEFT JOIN ratings
    ON stores.id = ratings.store_id

    WHERE
      stores.name LIKE ?
      OR stores.address LIKE ?

    GROUP BY stores.id
  `;

  db.query(
    sql,
    [
      req.user.id,
      '%' + search + '%',
      '%' + search + '%'
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );
};

exports.submitRating = (req, res) => {

  res.json({
    message: "Submit Rating"
  });
};
// EXPORT FUNCTIONS
// module.exports = {
//   getStores,
//   submitRating
// };