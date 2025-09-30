const express = require("express");
const Movie = require("../models/movies.model");
const router = express.Router();

router.get("/", async (req:any, res:any) => {
  try {
    const movies = await Movie.find().limit(10);
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching movies" });
  }
});

module.exports = router;
