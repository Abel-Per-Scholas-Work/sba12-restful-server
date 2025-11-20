const axios = require("axios");
async function searchMovies(req, res) {
	try {
		//check for title query
		if (!req.query.title) {
			throw new Error("Title query parameter is required");
		}

		//get the tilte from query
		const title = req.query.title;

		const response = await axios.get(
			`http://www.omdbapi.com/?s=${title}&apikey=${process.env.OMDB_API_KEY}`
		);

		// console.log(response.data);
		res.json(response.data);
	} catch (error) {
		// 400-500 range errors
		if (!error.response) {
			res.status(400).json({ message: error.message });
		} else if (error.response) {
			console.log(
				"API Error:",
				error.response.status,
				error.response.data,
				error.message
			);
			res
				.status(error.response.status)
				.json({ message: "Error fetching data from external API." });
		} else {
			console.error("Network Error:", error.message);
			res.status(500).json({ message: "A network error occurred." });
		}
	}
}

async function getMovieDetails(req, res) {
	try {
		const id = req.params.id;

		const response = await axios.get(
			`http://www.omdbapi.com/?i=${id}&apikey=${process.env.OMDB_API_KEY}`
		);

		// console.log(response.data);
		res.json(response.data);
	} catch (error) {
		console.log(error);

		// 400-500 range errors
		if (error.response) {
			console.log(
				"API Error:",
				error.response.status,
				error.response.data,
				error.message
			);
			res
				.status(error.response.status)
				.json({ message: "Error fetching data from external API." });
		} else {
			console.error("Network Error:", error.message);
			res.status(500).json({ message: "A network error occurred." });
		}
	}
}

module.exports = {
	getMovieDetails,
	searchMovies,
};
