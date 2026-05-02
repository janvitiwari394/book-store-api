const Book = require("../models/Book");

const createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const getBooks = async (req, res) => {
    const books = await Book.find();
    res.status(200).json(books);
};

const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: "Not found" });
        res.json(book);
    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
};

const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!book) return res.status(404).json({ message: "Not found" });
        res.json(book);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const deleteBook = async (req, res) => {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
};

const getAvailableBooks = async (req, res) => {
    const books = await Book.find({ available: true });
    res.json(books);
};

module.exports = {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    getAvailableBooks
};