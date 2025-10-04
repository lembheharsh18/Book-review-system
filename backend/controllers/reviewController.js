const Review = require('../models/reviewModel');
const Book = require('../models/bookModel');

// @desc    Add a review for a book
// @route   POST /api/books/:id/reviews
// @access  Protected
const addReview = async (req, res) => {
  try {
    const { rating, reviewText } = req.body;
    const bookId = req.params.id;

    // Check if all fields are provided
    if (!rating || !reviewText) {
      return res.status(400).json({ message: 'Please provide rating and review text' });
    }

    // Check if book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if user already reviewed this book
    const existingReview = await Review.findOne({
      bookId,
      userId: req.user._id,
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this book' });
    }

    // Create new review
    const review = await Review.create({
      bookId,
      userId: req.user._id,
      rating,
      reviewText,
    });

    // Recalculate average rating
    const reviews = await Review.find({ bookId });
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / reviews.length;

    // Update book with new average rating and number of reviews
    book.averageRating = averageRating;
    book.numReviews = reviews.length;
    await book.save();

    // Populate user info before sending response
    const populatedReview = await Review.findById(review._id).populate(
      'userId',
      'name email'
    );

    res.status(201).json({
      review: populatedReview,
      bookAverageRating: averageRating,
      totalReviews: reviews.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all reviews by a specific user
// @route   GET /api/books/reviews/user/:userId
// @access  Protected
const getUserReviews = async (req, res) => {
  try {
    const { userId } = req.params;

    // Check if the user is requesting their own reviews or is admin
    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Find all reviews by the user
    const reviews = await Review.find({ userId })
      .populate('bookId', 'title author genre description')
      .sort({ createdAt: -1 }); // Sort by newest first

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addReview,
  getUserReviews,
};
