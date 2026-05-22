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
app.get("/api/listings", async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT
                mi.id,
                m.title,
                m.description,
                mi.portions_available,
                mi.pickup_time_start
            FROM meal_instances mi
            JOIN meals m
                ON mi.meal_id = m.id
            WHERE mi.archived_at IS NULL
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch listings"
        });
    }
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