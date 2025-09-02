import express from 'express'

const app = express();

const port = 4000;

app.use(express.json())

app.get('/', (req,res) => {
    res.send("I m root api of my app")
});

// Book Store API Started

const books = [
    {
        id : 1,
        title: "Book 1"
    },
    {
        id : 2,
        title: "Book 2"
    }
]

app.get('/get-all-books', (req,res) => {
    res.json({books})
})

app.post('/add-books', (req,res) => {
    const newBook = {
        id : books.length + 1,
        title: `Book ${books.length + 1}`
    }
    books.push(newBook);
    res.json({
        newBook,
        message: "New book added successfully"
    });
})

app.put('/update/:id', (req,res) => {
    console.log(req.params.id, typeof req.params.id);
    const findBook = books.find(book => book.id === parseInt(req.params.id));
    console.log(findBook, "finded book");
    console.log(req.body, "req body title");
    if(findBook) {
        findBook.title = req.body.title || findBook.title;
        res.status(200).json({
            findBook,
            message: "Book finded successfully"
        })    
    }else {
        res.status(404).json({message: "Book not found"})
    }
})

app.delete('/delete/:id', (req,res) => {
    const findIndex = books.find(book => book.id === parseInt(req.params.id));
    console.log(findIndex, "find index");
    if(findIndex !== -1) {
        const deleteBook = books.splice(findIndex, 1);
        res.status(200).json({
            book : deleteBook,
            message: "Book deleted sucessfully"
        })
    }else {
        res.status(404).json({
            message:"Book not found"
        })
    }
})



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})