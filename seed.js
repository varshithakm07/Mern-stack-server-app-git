// Import mongoose to establish a connection with MongoDB
const mongoose = require("mongoose");

// Import dotenv to load environment variables from the .env file
const dotenv = require("dotenv");

// Import the Book model
const Book = require("./models/Book");

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)   // ✅ FIXED HERE
  .then(async () => {
    console.log("Connected to MongoDB");

    const books = [
      { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951 },
      { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
      { title: "1984", author: "George Orwell", year: 1949 },
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
      { title: "Pride and Prejudice", author: "Jane Austen", year: 1813 }
    ];

    await Book.insertMany(books);

    console.log("Books inserted successfully");

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Seeding error:", err);
    mongoose.connection.close();
  });