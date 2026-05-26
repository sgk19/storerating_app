exports.submitRating = (req, res) => {

  const { storeId, rating } = req.body;

  if (rating < 1 || rating > 5) {

    return res.status(400).json({
      message: "Rating must be between 1 and 5"
    });

  }

  const sql = `
    INSERT INTO ratings
    (user_id, store_id, rating)

    VALUES (?, ?, ?)

    ON DUPLICATE KEY UPDATE
    rating = VALUES(rating)
  `;

  db.query(
    sql,
    [
      req.user.id,
      storeId,
      rating
    ],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Rating submitted"
      });

    }
  );
};