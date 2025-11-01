const express = require("express");
const reviewRoute = express.Router();

const {
  getReviews,
  createReview,
  getReviewsByMovieId,
  updateReview,
} = require("../data/queries/reviews");

// reviewRoute.get("/", async (req, res) => {
//   const reviews = getReviews();
//   res.send("Here are the reviews.", reviews);
// });

reviewRoute.get("/movie/:id", async (req, res) => {
  const review = await getReviewsByMovieId(req.params.id);
  res.send(review);
});

reviewRoute.post("/", async (req, res) => {
  const { content, author, movieId } = req.body;
  const review = await createReview(content, author, movieId);
  res.send(review);
});

reviewRoute.put("/:id", async (req, res) => {
  const { content, author, movieId } = req.body;
  const updated = await updateReview(req.params.id, content, author, movieId);
  res.send({ message: "Succesfully updated", payload: updated });
});
module.exports = reviewRoute;
