import express from 'express';
import { ensureAuth } from '../middlewares/authMiddleware.js';
import { addMovie, addMovieForm, movieManagement, editMovie, editMovieForm, getAllMovies, deleteMovie } from '../controllers/moviesController.js';

const router = express.Router();

router.get('/', getAllMovies);
router.get('/manage-movies', ensureAuth, movieManagement);

router.get('/add', ensureAuth, addMovieForm);
router.post('/add', ensureAuth, addMovie);

router.get('/edit/:id', ensureAuth, editMovieForm);
router.post('/edit/:id', ensureAuth, editMovie);

router.post('/delete/:id', ensureAuth, deleteMovie);

export default router;
