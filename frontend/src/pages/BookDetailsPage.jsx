import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const BookDetailsPage = () => {
  const { id } = useParams();
  const { user, token } = useAuth();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Review form state
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  // Fetch book details and reviews
  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(response.data.book);
        setReviews(response.data.reviews);
        setLoading(false);
      } catch (error) {
        setError('Failed to fetch book details. Please try again later.');
        setLoading(false);
        console.error('Error fetching book:', error);
      }
    };

    fetchBookDetails();
  }, [id]);

  // Handle review submission
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');
    setSubmitting(true);

    try {
      const response = await axios.post(
        `http://localhost:5000/api/books/${id}/reviews`,
        { rating, reviewText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Add new review to the list
      setReviews([response.data.review, ...reviews]);
      
      // Update book's average rating
      if (book) {
        setBook({
          ...book,
          averageRating: response.data.bookAverageRating,
          numReviews: response.data.totalReviews,
        });
      }

      setReviewSuccess('Review submitted successfully!');
      setRating(5);
      setReviewText('');
      setSubmitting(false);
    } catch (error) {
      setReviewError(
        error.response?.data?.message || 'Failed to submit review. Please try again.'
      );
      setSubmitting(false);
      console.error('Error submitting review:', error);
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${
          index < Math.round(rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
        } transition-colors`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  // Calculate rating distribution for the chart
  const getRatingDistribution = () => {
    const distribution = [
      { rating: '5★', count: 0, percentage: 0 },
      { rating: '4★', count: 0, percentage: 0 },
      { rating: '3★', count: 0, percentage: 0 },
      { rating: '2★', count: 0, percentage: 0 },
      { rating: '1★', count: 0, percentage: 0 },
    ];

    const totalReviews = reviews.length;
    
    if (totalReviews === 0) return distribution;

    // Count reviews for each rating
    reviews.forEach(review => {
      const ratingIndex = 5 - review.rating; // Convert 5->0, 4->1, etc.
      distribution[ratingIndex].count++;
    });

    // Calculate percentages
    distribution.forEach(item => {
      item.percentage = totalReviews > 0 ? Math.round((item.count / totalReviews) * 100) : 0;
    });

    return distribution;
  };

  if (loading) {
    return (
      <div className="h-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-center transition-colors">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-center transition-colors">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4 transition-colors">{error}</p>
          <Link
            to="/"
            className="bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="h-screen bg-gray-50 dark:bg-gray-900 flex justify-center items-center transition-colors">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4 transition-colors">Book not found</p>
          <Link
            to="/"
            className="bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 transition-colors overflow-hidden">
      <div className="h-full overflow-y-auto custom-scrollbar smooth-scroll">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-6 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Books
          </Link>

          {/* Book Details Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8 transition-colors">
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">{book.title}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 transition-colors">by {book.author}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-gray-700 dark:text-gray-300 transition-colors">Genre:</span>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm transition-colors">
                  {book.genre}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-gray-700 dark:text-gray-300 transition-colors">Year:</span>
                <span className="text-gray-600 dark:text-gray-400 transition-colors">{book.year}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-gray-700 dark:text-gray-300 transition-colors">Added by:</span>
                <span className="text-gray-600 dark:text-gray-400 transition-colors">{book.addedBy?.name || 'Unknown'}</span>
              </div>
            </div>

            {book.averageRating > 0 && (
              <div className="flex items-center mb-6">
                <div className="flex">{renderStars(book.averageRating)}</div>
                <span className="ml-2 text-gray-600 dark:text-gray-400 transition-colors">
                  {book.averageRating.toFixed(1)} ({book.numReviews}{' '}
                  {book.numReviews === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 transition-colors">Description</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed transition-colors">{book.description}</p>
            </div>
          </div>

          {/* Rating Distribution Chart */}
          {reviews.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8 transition-colors">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 transition-colors">Rating Distribution</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={getRatingDistribution()}
                    margin={{
                      top: 20,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis 
                      dataKey="rating" 
                      tick={{ fontSize: 12, fill: 'currentColor' }}
                      className="text-gray-600 dark:text-gray-400"
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: 'currentColor' }}
                      className="text-gray-600 dark:text-gray-400"
                      label={{ value: 'Number of Reviews', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgb(55 65 81)',
                        border: 'none',
                        borderRadius: '8px',
                        color: 'white'
                      }}
                      formatter={(value) => [
                        `${value} reviews (${getRatingDistribution().find(item => item.count === value)?.percentage || 0}%)`,
                        'Count'
                      ]}
                    />
                    <Bar 
                      dataKey="count" 
                      fill="url(#colorGradient)"
                      radius={[4, 4, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#1D4ED8" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors">
                  Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </p>
              </div>
            </div>
          )}

          {/* Reviews Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8 transition-colors">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 transition-colors">Reviews</h2>

            {/* Review Form - Only show if user is authenticated */}
            {user ? (
              <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors">
                  Write a Review
                </h3>

                {reviewSuccess && (
                  <div className="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-200 px-4 py-3 rounded mb-4 transition-colors">
                    {reviewSuccess}
                  </div>
                )}

                {reviewError && (
                  <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-4 transition-colors">
                    {reviewError}
                  </div>
                )}

                <form onSubmit={handleReviewSubmit}>
                  <div className="mb-4">
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2 transition-colors">
                      Rating
                    </label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full md:w-48 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      required
                    >
                      <option value={5}>5 - Excellent</option>
                      <option value={4}>4 - Very Good</option>
                      <option value={3}>3 - Good</option>
                      <option value={2}>2 - Fair</option>
                      <option value={1}>1 - Poor</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2 transition-colors">
                      Your Review
                    </label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      rows="4"
                      placeholder="Share your thoughts about this book..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-6 py-2 rounded-md text-white transition-colors ${
                      submitting
                        ? 'bg-blue-400 dark:bg-blue-600 cursor-not-allowed'
                        : 'bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800'
                    }`}
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                <p className="text-gray-600 dark:text-gray-400 mb-4 transition-colors">
                  Please{' '}
                  <Link to="/login" className="text-blue-600 dark:text-blue-400 hover:underline transition-colors">
                    login
                  </Link>{' '}
                  to write a review.
                </p>
              </div>
            )}

            {/* Reviews List */}
            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review._id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white transition-colors">
                          {review.userId?.name || 'Anonymous'}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors">
                          {new Date(review.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className="flex">{renderStars(review.rating)}</div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed transition-colors">{review.reviewText}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400 text-center py-8 transition-colors">
                No reviews yet. Be the first to review this book!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
