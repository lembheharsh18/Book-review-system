# 📚 Book Review System

A full-stack web application for discovering, reviewing, and managing your favorite books. Built with modern technologies and featuring a beautiful dark mode interface.

![Book Review System](https://img.shields.io/badge/React-19.1.1-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-blue)

## 🌟 Features

### 📖 Book Management
- **Add Books**: Users can add new books with detailed information
- **Browse Library**: Discover books with pagination and filtering
- **Search Functionality**: Find books by title or author
- **Genre Filtering**: Filter books by category
- **Book Details**: Comprehensive book information with reviews

### ⭐ Review System
- **Write Reviews**: Authenticated users can rate and review books (1-5 stars)
- **Rating Distribution**: Visual chart showing rating breakdown using Recharts
- **Review Management**: Users can view their review history
- **Average Ratings**: Calculated and displayed for each book

### 👤 User Features
- **User Authentication**: Secure JWT-based login/signup system
- **User Profiles**: Personalized profile pages showing added books and reviews
- **Protected Routes**: Secure access to user-specific features
- **Profile Statistics**: Track books added and reviews written

### 🎨 UI/UX Features
- **Dark Mode**: Beautiful dark/light theme toggle with smooth transitions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Animated Scrollbars**: Custom styled scrollbars with smooth animations
- **Modern Interface**: Clean, intuitive design with Tailwind CSS
- **Loading States**: Smooth loading animations and error handling

## 🚀 Tech Stack

### Frontend
- **React 19.1.1** - Modern React with hooks and context
- **React Router DOM v7** - Client-side routing
- **Tailwind CSS v3** - Utility-first CSS framework
- **Recharts** - Data visualization for rating charts
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js v5** - Web application framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (or local MongoDB installation)

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/lembheharsh18/Book-review-system.git
cd Book-review-system
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment variables file
cp .env.example .env
```

### 3. Environment Variables
Create a `.env` file in the backend directory:
```env
# Database
MONGODB_URI=your_mongodb_connection_string

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key

# Server Port
PORT=5000
```

### 4. Frontend Setup
```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install
```

### 5. Start the Application

#### Development Mode
```bash
# Terminal 1 - Start Backend Server
cd backend
npm start

# Terminal 2 - Start Frontend Development Server
cd frontend
npm run dev
```

#### Production Mode
```bash
# Build frontend
cd frontend
npm run build

# Start backend (serves both API and static files)
cd backend
npm run start
```

## 🌐 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Books
- `GET /api/books` - Get all books with pagination and filters
- `GET /api/books/:id` - Get book details with reviews
- `POST /api/books` - Add new book (authenticated)

### Reviews
- `POST /api/books/:id/reviews` - Add review to book (authenticated)
- `GET /api/books/user/:userId/reviews` - Get user's reviews

## 📱 Usage

### Getting Started
1. **Sign Up**: Create a new account or login with existing credentials
2. **Browse Books**: Explore the book library on the home page
3. **Add Books**: Use the "Add Book" button to contribute new books
4. **Write Reviews**: Click on any book to view details and write reviews
5. **Manage Profile**: View your added books and reviews in your profile

### Key Features Usage
- **Search**: Use the search bar to find books by title or author
- **Filter**: Select genres from the dropdown to filter books
- **Dark Mode**: Toggle between light and dark themes using the profile dropdown
- **Reviews**: Rate books from 1-5 stars and write detailed reviews
- **Charts**: View rating distribution charts on book detail pages

## 🎨 Screenshots

### Home Page (Light Mode)
- Clean book grid layout with search and filtering
- Responsive design with pagination

### Home Page (Dark Mode)
- Beautiful dark theme with smooth transitions
- Custom animated scrollbars

### Book Details
- Comprehensive book information
- Rating distribution chart using Recharts
- Review system with star ratings

### User Profile
- Personal statistics and book management
- User's books and reviews history

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS v3 with custom configurations:
- Dark mode support
- Custom scrollbar styles
- Responsive breakpoints
- Custom color palette

### MongoDB Schema
```javascript
// User Schema
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}

// Book Schema
{
  title: String,
  author: String,
  description: String,
  genre: String,
  year: Number,
  addedBy: ObjectId (ref: User),
  averageRating: Number,
  numReviews: Number
}

// Review Schema
{
  bookId: ObjectId (ref: Book),
  userId: ObjectId (ref: User),
  rating: Number (1-5),
  reviewText: String,
  createdAt: Date
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Harsh Lembhe**
- GitHub: [@lembheharsh18](https://github.com/lembheharsh18)
- Email: lembheharsh18@gmail.com

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The web framework used
- [Tailwind CSS](https://tailwindcss.com/) - For the beautiful styling
- [Recharts](https://recharts.org/) - For data visualization
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) - Database hosting
- [Vite](https://vitejs.dev/) - Build tool and development server

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub or contact me directly.

---

⭐ **Star this repository if you found it helpful!** ⭐