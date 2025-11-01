const express = require("express");
const ticketsRouter = express.Router();

ticketsRouter.get("/", (req, res) => {
  res.send("These are the tickets");
});

ticketsRouter.post("/", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

module.exports = ticketsRouter;
