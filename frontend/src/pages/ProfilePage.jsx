import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout, token } = useAuth();

  const [userBooks, setUserBooks] = useState([]);
  const [userReviews, setUserReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('books'); // 'books' or 'reviews'

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user || !token) return;

      try {
        setLoading(true);
        setError('');

        // Fetch user's books
        const booksResponse = await axios.get(
          `http://localhost:5000/api/books?addedBy=${user._id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        // Fetch user's reviews
        const reviewsResponse = await axios.get(
          `http://localhost:5000/api/books/reviews/user/${user._id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setUserBooks(booksResponse.data.books || []);
        setUserReviews(reviewsResponse.data || []);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user, token]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-4 h-4 ${
          index < Math.round(rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
        } transition-colors`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 transition-colors overflow-hidden">
      <div className="h-full overflow-y-auto custom-scrollbar smooth-scroll">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white transition-colors">Profile</h1>
            <Link
              to="/"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>

          {/* User Info Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">
                  {user?.name || 'User'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 transition-colors">{user?.email}</p>
                <div className="mt-4 flex space-x-6 text-sm">
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white transition-colors">
                      {userBooks.length}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 ml-1 transition-colors">
                      Books Added
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900 dark:text-white transition-colors">
                      {userReviews.length}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 ml-1 transition-colors">
                      Reviews Written
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <Link
                  to="/add-book"
                  className="block text-center bg-green-600 dark:bg-green-700 text-white px-4 py-2 rounded-md hover:bg-green-700 dark:hover:bg-green-800 transition-colors"
                >
                  Add New Book
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full bg-red-600 dark:bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-700 dark:hover:bg-red-800 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md mb-8 transition-colors">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('books')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'books'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  My Books ({userBooks.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`py-4 px-6 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'reviews'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  My Reviews ({userReviews.length})
                </button>
              </nav>
            </div>

            <div className="p-6">
              {loading ? (
                <div className="flex justify-center items-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : error ? (
                <div className="text-center py-12">
                  <p className="text-red-600 dark:text-red-400">{error}</p>
                </div>
              ) : activeTab === 'books' ? (
                /* Books Tab */
                userBooks.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userBooks.map((book) => (
                      <div key={book._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 transition-colors">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 transition-colors">
                          by {book.author}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mb-3 line-clamp-2 transition-colors">
                          {book.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full transition-colors">
                            {book.genre}
                          </span>
                          <Link
                            to={`/book/${book._id}`}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium transition-colors"
                          >
                            View Details
                          </Link>
                        </div>
                        {book.averageRating > 0 && (
                          <div className="flex items-center mt-3">
                            <div className="flex">{renderStars(book.averageRating)}</div>
                            <span className="ml-2 text-xs text-gray-600 dark:text-gray-400 transition-colors">
                              {book.averageRating.toFixed(1)} ({book.numReviews} reviews)
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-600 dark:text-gray-400 mb-4 transition-colors">
                      You haven't added any books yet.
                    </p>
                    <Link
                      to="/add-book"
                      className="inline-block bg-green-600 dark:bg-green-700 text-white px-6 py-3 rounded-md hover:bg-green-700 dark:hover:bg-green-800 transition-colors"
                    >
                      Add Your First Book
                    </Link>
                  </div>
                )
              ) : (
                /* Reviews Tab */
                userReviews.length > 0 ? (
                  <div className="space-y-6">
                    {userReviews.map((review) => (
                      <div key={review._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white transition-colors">
                              {review.bookId?.title || 'Unknown Book'}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors">
                              by {review.bookId?.author || 'Unknown Author'}
                            </p>
                          </div>
                          <div className="flex items-center">
                            <div className="flex">{renderStars(review.rating)}</div>
                            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400 transition-colors">
                              {review.rating}/5
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-3 transition-colors">
                          {review.reviewText}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-500 transition-colors">
                            {new Date(review.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                          {review.bookId && (
                            <Link
                              to={`/book/${review.bookId._id}`}
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium transition-colors"
                            >
                              View Book
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-600 dark:text-gray-400 mb-4 transition-colors">
                      You haven't written any reviews yet.
                    </p>
                    <Link
                      to="/"
                      className="inline-block bg-blue-600 dark:bg-blue-700 text-white px-6 py-3 rounded-md hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
                    >
                      Browse Books to Review
                    </Link>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
