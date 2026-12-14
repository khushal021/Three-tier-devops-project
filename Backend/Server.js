
const express = require("express");
const db = require("./db");
const cors = require("cors");

const app = express();
app.disable("x-powered-by");
const PORT = 5000;

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Server is Running Successfully!");
});

// Create User API
app.post("/users", (req, res) => {
    const { name, email } = req.body;
    const sql = "INSERT INTO users (name, email) VALUES (?, ?)";

    db.query(sql, [name, email], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to create user" });
        }

        res.status(201).json({
            message: "User created successfully!",
            userId: result.insertId
        });
    });
});

// Get All Users API
app.get("/users", (req, res) => {
    const sql = "SELECT * FROM users";

    db.query(sql, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to fetch users" });
        }

        res.status(200).json(result);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
