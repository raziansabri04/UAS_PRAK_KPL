const express = require('express');
const app = express();
const PORT = 3000;

// Middleware agar Express bisa membaca data berformat JSON
app.use(express.json());

// Database sementara (Array di dalam memori)
let books = [
    { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata", year: 2005 },
    { id: 2, title: "Bumi", author: "Tere Liye", year: 2014 }
];

// --- ENDPOINT GET (Read All) ---
app.get('/books', (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Data buku berhasil diambil",
        data: books
    });
});

// --- ENDPOINT POST (Create) ---
app.post('/books', (req, res) => {
    const { title, author, year } = req.body;
    
    const newBook = {
        id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
        title,
        author,
        year
    };

    books.push(newBook);
    res.status(201).json({
        status: "success",
        message: "Buku berhasil ditambahkan",
        data: newBook
    });
});

// --- ENDPOINT PUT (Update) ---
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, author, year } = req.body;
    
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex !== -1) {
        books[bookIndex] = { id, title, author, year };
        res.status(200).json({
            status: "success",
            message: `Buku dengan ID ${id} berhasil diperbarui`,
            data: books[bookIndex]
        });
    } else {
        res.status(404).json({
            status: "fail",
            message: "Buku tidak ditemukan"
        });
    }
});

// --- ENDPOINT DELETE (Delete) ---
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex !== -1) {
        const deletedBook = books.splice(bookIndex, 1);
        res.status(200).json({
            status: "success",
            message: `Buku dengan ID ${id} berhasil dihapus`,
            data: deletedBook[0]
        });
    } else {
        res.status(404).json({
            status: "fail",
            message: "Buku tidak ditemukan"
        });
    }
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Endpoint tersedia:`);
    console.log(`GET    : http://localhost:${PORT}/books`);
    console.log(`POST   : http://localhost:${PORT}/books`);
    console.log(`PUT    : http://localhost:${PORT}/books/:id`);
    console.log(`DELETE : http://localhost:${PORT}/books/:id`);
});