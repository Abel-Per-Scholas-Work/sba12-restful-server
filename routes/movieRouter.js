const express = require("express");
const {
	searchMovies,
	getMovieDetails,
} = require("../controllers/movieController");

const movieRouter = express.Router();

//apikey
const apiKey = process.env.OMDB_API_KEY;

// Routes

/**
 * GET /api/movies/
 */
movieRouter.get("/", (req, res) => {
	res.send("Sending all movies...");
});

/**
 * GET /api/movies/search
 */
movieRouter.get("/search", searchMovies);

/**
 * GET /api/movies/:id
 */
movieRouter.get("/:id", getMovieDetails);

module.exports = movieRouter;
