const Book = require("../models/book");

// 1. Add book
exports.createBook = async (req, res) => {
  const book = new Book(req.body);
  const saved = await book.save();
  res.json(saved);
};

// 2. Get all books
exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

// 3. Get one book
exports.getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
};

// 4. Update book
exports.updateBook = async (req, res) => {
  const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// 5. Delete book
exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
};