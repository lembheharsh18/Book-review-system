const Book = require('../models/bookModel');
const Review = require('../models/reviewModel');

// @desc    Add a new book
// @route   POST /api/books
// @access  Protected
const addBook = async (req, res) => {
  try {
    const { title, author, description, genre, year } = req.body;

    // Check if all fields are provided
    if (!title || !author || !description || !genre || !year) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    // Create book with user ID from req.user
    const book = await Book.create({
      title,
      author,
      description,
      genre,
      year,
      addedBy: req.user._id,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all books with pagination, search, and filtering
// @route   GET /api/books?page=1&search=query&genre=genre&addedBy=userId
// @access  Public
const getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;
    const { search, genre, addedBy } = req.query;

    // Build query object
    let query = {};

    // Add search functionality - search in title and author
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }

    // Add genre filter
    if (genre) {
      query.genre = { $regex: genre, $options: 'i' };
    }

    // Add addedBy filter for user-specific books
    if (addedBy) {
      query.addedBy = addedBy;
    }

    // Get books with filters
    const books = await Book.find(query)
      .populate('addedBy', 'name email')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    // Get total count with the same filters
    const total = await Book.countDocuments(query);

    res.json({
      books,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalBooks: total,
      filters: {
        search: search || null,
        genre: genre || null,
        addedBy: addedBy || null,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single book by ID with reviews
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate(
      'addedBy',
      'name email'
    );

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Get reviews for this book
    const reviews = await Review.find({ bookId: req.params.id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      book,
      reviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Protected
const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if user is the one who added the book
    if (book.addedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Not authorized to update this book',
      });
    }

    const { title, author, description, genre, year } = req.body;

    // Update book fields
    book.title = title || book.title;
    book.author = author || book.author;
    book.description = description || book.description;
    book.genre = genre || book.genre;
    book.year = year || book.year;

    const updatedBook = await book.save();

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Protected
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if user is the one who added the book
    if (book.addedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Not authorized to delete this book',
      });
    }

    // Delete all reviews associated with this book
    await Review.deleteMany({ bookId: req.params.id });

    await book.deleteOne();

    res.json({ message: 'Book and associated reviews removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
};
