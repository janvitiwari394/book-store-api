const express = require("express");
const router = express.Router();

const {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    getAvailableBooks
} = require("../controllers/bookController");

router.post("/", createBook);
router.get("/", getBooks);
router.get("/available", getAvailableBooks);
router.get("/:id", getBookById);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;+