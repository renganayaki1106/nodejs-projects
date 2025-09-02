import Book from "../models/book.js";

export const getAllBook = async (req, res) => {
    try {

        const getAllBook = await Book.find();

        if (getAllBook.length > 0) {
            res.status(200).json({
                success: true,
                message: "All books are listed successfully",
                books: getAllBook
            })
        } else {
            res.status(404).json({
                success: false,
                message: "No books available",
            })
        }

    } catch (err) {
        console.log("Error adding a book", err);
        res.status(500).json({
            success: false,
            message: "Server Error",
            error: err.message
        })
    }
}

export const addBook = async (req, res) => {
    try {
        const { title, author } = req.body;

        if (!title || !author) {
            return res.status(400).json({
                message: "Title and author is required"
            })
        }

        const newBook = await Book.create({
            title,
            author
        })

        const saveBook = await newBook.save()

        res.status(201).json({
            success: true,
            messageL: "New Book added Successfully",
            book: saveBook
        })

    } catch (err) {

        console.log("Error adding a book", err);
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })

    }

}

export const updateBook = async (req, res) => {

    try {
        const { id } = req.params;
        const { title, author } = req.body;

        const book = await Book.findById(id);

        if (!book) {
            res.status(400).json({
                success: false,
                message: "Book not found"
            })
        }

        const updateBook = await Book.findByIdAndUpdate(id, {
            title,
            author
        }, { new: true, runValidators: true })

        res.status(200).json({
            success: true,
            message: "Book updated successfully",
            book: updateBook
        })


    } catch (err) {
        console.log("Error updating a book", err);
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })
    }

}

export const deleteBook = async (req, res) => {
    try {

        const { id } = req.params;

        const book = await Book.findById(id);

        if (!book) {
            res.status(400).json({
                success: false,
                message: "Book not found"
            })
        }

        await Book.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Book deleted Successfully",
        })



    } catch (err) {

        console.log("Error deleting a book", err);
        res.status(500).json({
            message: "Server Error",
            error: err.message
        })

    }
}