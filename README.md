# Library Management System - Backend API

A RESTful Backend API for managing library books, built with **Node.js**, **Express.js**, and **MongoDB**.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Environment:** dotenv

## Features

- Full CRUD operations on book records
- Search books by title or author
- Input validation with Mongoose schema validators
- Proper HTTP status codes (200, 201, 400, 404, 500)
- Centralized error handling middleware
- Async/Await with try-catch in all controllers

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /books | Add a new book |
| GET | /books | Get all book records |
| GET | /books/:id | Get book by ID |
| PUT | /books/:id | Update book details |
| DELETE | /books/:id | Delete book record |
| GET | /books/search?title=xyz | Search book by title |
| GET | /books/search?author=abc | Search book by author |

## Book Schema Fields

- Title (Required)
- Author (Required)
- ISBN (Required, Unique)
- Genre (Required)
- Publisher (Required)
- Publication Year
- Total Copies (Required, min: 1)
- Available Copies (defaults to Total Copies)
- Shelf Location
- Book Type (Reference / Circulating)
- Status (Available / Checked Out, default: Available)

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/username/library-management-system.git
   cd library-management-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (use `.env.example` as reference):
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## Deployment

Deployed on **Render** as a Web Service.

- **Build Command:** `npm install`
- **Start Command:** `node server.js`

## Project Structure

```
library-management-system/
├── config/
│   └── db.js
├── controllers/
│   └── bookController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Book.js
├── routes/
│   └── bookRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Subject Info

- **Subject:** AI Driven Full Stack Development (AI308B)
- **Exam:** MSE-1 Practical, Even Sem 2025-26
