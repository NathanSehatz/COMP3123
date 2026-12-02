require("dotenv").config();

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
}

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const demoUser = {
    id: 1,
    username: "student",
    password: "demo123"
};

app.get("/api/health", (req, res) => {
    res.json({ message: "Secure Task Manager API is running" });
});

app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    if (
        username !== demoUser.username ||
        password !== demoUser.password
    ) {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    const user = {
        id: demoUser.id,
        username: demoUser.username
    };

    const token = jwt.sign(user, JWT_SECRET, {
        expiresIn: "1h",
        algorithm: "HS256"
    });

    res.json({ token, user });
});

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7)
        : null;

    if (!token) {
        return res.status(401).json({
            message: "Access token required"
        });
    }

    try {
        req.user = jwt.verify(token, JWT_SECRET, {
            algorithms: ["HS256"]
        });
        next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

app.get("/api/profile", authenticateToken, (req, res) => {
    res.json({
        message: "Protected route accessed successfully",
        user: {
            id: req.user.id,
            username: req.user.username
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
