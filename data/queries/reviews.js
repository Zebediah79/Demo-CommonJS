const db = require("../client");

async function createReview(content, author, movieId) {
  const sql = `
    INSERT INTO reviews
        (content, author, movie_id)
    VALUES
        ($1, $2, $3)
    RETURNING *
    `;
  const {
    rows: [review],
  } = await db.query(sql, [content, author, movieId]);
  return review;
}

async function getReviews() {
  const sql = `
    SELECT *
    FROM reviews
    `;
  const { rows: reviews } = await db.query(sql);
  return reviews;
}

async function getReviewsByMovieId(id) {
  const sql = `
    SELECT *
    FROM reviews
    WHERE movie_id = $1`;
  const { rows: review } = await db.query(sql, [id]);
  return review;
}

async function updateReview(id, content, author, movieId) {
  const SQL = `
    UPDATE reviews 
    SET 
    content = $2, 
    author = $3, 
    movie_id = $4, 
    updated_at = NOW()
    WHERE id = $1
    RETURNING *
    `;
  const {
    rows: [review],
  } = await db.query(SQL, [id, content, author, movieId]);
  return review;
}

module.exports = {
  createReview,
  getReviews,
  getReviewsByMovieId,
  updateReview,
};
