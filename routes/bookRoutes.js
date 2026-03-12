const express = require("express");
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
  searchBooks,
} = require("../controllers/bookController");

// Search route MUST be before /:id route to avoid conflict
router.get("/search", searchBooks);

router.route("/").get(getAllBooks).post(addBook);

router.route("/:id").get(getBookById).put(updateBook).delete(deleteBook);

module.exports = router;
