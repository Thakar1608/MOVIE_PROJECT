import Movies from "../models/Movies.js";

export const addMovie = async (req, res) => {
    try {
        const { title, description, image, price, release_date, director } = req.body;
        await Movies.create({ title, description, image, price, release_date, director });
        res.redirect('/manage-movies');
    } catch (error) {
        console.log("Failed to add movie.");
        res.status(500).send("Failed to add movie.");
    }
}

export const addMovieForm = async (req, res) => {
    try {
        res.render('addMovie');
    } catch (error) {
        console.log("Failed to fetch movie form");
        res.status(500).send("Failed to fetch movie form.");
    }
}

export const getAllMovies = async (req, res) => {
    try {
        const movies = await Movies.find();
        res.render('movies', { movies });
    } catch (error) {
        console.log("Failed to fetch movies.");
        res.status(500).send("Failed to fetch movies.");
    }
}

export const movieManagement = async (req, res) => {
    try {
        const userId = req.cookies.userid;
        if (!userId) {
            return res.redirect('/login');
        }
        const movies = await Movies.find();
        res.render('movieManagement', { movies });
    } catch (error) {
        console.log("Failed to fetch movies.");
        res.status(500).send("Failed to fetch movies.");
    }
}

export const editMovieForm = async (req, res) => {
    try {
        const movie = await Movies.findById(req.params.id);
        res.render('editMovie', { movie });
    } catch (error) {
        console.log("Failed to fetch movie.");
        res.status(500).send("Failed to fetch movie.");
    }
}

export const editMovie = async (req, res) => {
    try {
        const { title, description, image, price, release_date, director } = req.body;
        if (!title || !description || !image || !price || !release_date || !director) {
            return res.status(400).send('All fields are required');
        }
        const updatedMovie = { title, description, image, price, release_date, director };
        await Movies.findByIdAndUpdate(req.params.id, updatedMovie);
        res.redirect('/manage-movies');
    } catch (error) {
        console.error("Failed to update movie: ", error);
        res.status(500).send("Failed to update movie.");
    }
}

export const deleteMovie = async (req, res) => {
    try {
        await Movies.findByIdAndDelete(req.params.id);
        res.redirect('/manage-movies');
    } catch (error) {
        console.error('Failed to delete movie:', error);
        res.status(500).send('Failed to delete movie');
    }
};
