const db = require("../client");

async function getMovieWithReviews(id) {
  const SQL = `
  SELECT movies.*, reviews.*
  FROM movies_reviews
  JOIN movies ON movies_reviews.movie_id = movies.id
  JOIN reviews ON movies_reviews.movie_id = reviews.movie_id
  WHERE movies_reviews.movie_id = $1;
  `;

  const { rows: moviesWithReviews } = await db.query(SQL[id]);
  return moviesWithReviews;
}

async function createMovie({ name, releaseDate, runningTime }) {
  try {
    const SQL = `
        INSERT INTO movies(name, release_date, running_time)
        VALUES($1, $2, $3) RETURNING *
        `;
    const {
      rows: [movie],
    } = await db.query(SQL, [name, releaseDate, runningTime]);
    return movie;
  } catch (err) {
    console.error(err);
  }
}

module.exports = { createMovie, getMovieWithReviews };
