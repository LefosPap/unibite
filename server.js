require("dotenv").config();

const express = require("express");
const pool = require("./db/db");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static("public"));

// Basic route
app.get("/", (req, res) => {
    res.send("UniBite server running");
});

// API route
app.get("/api/listings", (req, res) => {

    const listings = [
        {
            id: 1,
            dishName: "Pastitsio",
            portions: 3,
            pickupLocation: "Library",
            pickupTime: "18:00"
        },
        {
            id: 2,
            dishName: "Lentil Soup",
            portions: 1,
            pickupLocation: "Dorm A",
            pickupTime: "19:00"
        }
    ];

    res.json(listings);
});

app.get("/test-db", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT NOW();"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Database connection failed"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});