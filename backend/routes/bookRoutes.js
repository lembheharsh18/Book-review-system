const express = require('express');
const router = express.Router();
const {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');
const { addReview, getUserReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/books
// @desc    Get all books with pagination
// @access  Public
router.get('/', getBooks);

// @route   POST /api/books
// @desc    Add a new book
// @access  Protected
router.post('/', protect, addBook);

// @route   GET /api/books/:id
// @desc    Get a single book by ID with reviews
// @access  Public
router.get('/:id', getBookById);

// @route   PUT /api/books/:id
// @desc    Update a book
// @access  Protected
router.put('/:id', protect, updateBook);

// @route   DELETE /api/books/:id
// @desc    Delete a book
// @access  Protected
router.delete('/:id', protect, deleteBook);

// @route   POST /api/books/:id/reviews
// @desc    Add a review for a book
// @access  Protected
router.post('/:id/reviews', protect, addReview);

// @route   GET /api/books/reviews/user/:userId
// @desc    Get all reviews by a specific user
// @access  Protected
router.get('/reviews/user/:userId', protect, getUserReviews);

module.exports = router;
