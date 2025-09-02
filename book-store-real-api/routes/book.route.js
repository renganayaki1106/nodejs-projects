import express from 'express';
import { getAllBook, addBook, updateBook, deleteBook } from "../controllers/book.controller.js";

const router = express.Router();

router.get("/get-all-books", getAllBook);
router.post("/add-book", addBook);
router.put("/update/:id", updateBook);
router.delete("/delete/:id", deleteBook);

export default router;