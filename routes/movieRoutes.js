// this file will handle requests for /movies - these
// routes work with movies resources

const express = require("express");
const { getMovieWithReviews } = require("../data/queries/movies");
const movieRouter = express.Router();

movieRouter.get("/", (req, res) => {
  res.send("Here are the movies.");
});

movieRouter.get("/:id", async (req, res) => {});

movieRouter.get("/:id/reviews", async (req, res) => {
  const moviesWithReviews = await getMovieWithReviews(req.params.id);
  res.send(moviesWithReviews);
});

movieRouter.post("/", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

module.exports = movieRouter;
