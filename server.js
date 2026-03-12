const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const errorHandler = require("./middleware/errorHandler");

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/books", bookRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Library Management System API",
    endpoints: {
      getAllBooks: "GET /books",
      getBookById: "GET /books/:id",
      addBook: "POST /books",
      updateBook: "PUT /books/:id",
      deleteBook: "DELETE /books/:id",
      searchBooks: "GET /books/search?title=xyz",
    },
  });
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
