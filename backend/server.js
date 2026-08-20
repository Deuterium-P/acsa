const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory list to temporarily save users while the server is running
const USERS_DB = [];

// 1. SIGN UP (Create Account) ROUTE
app.post('/api/signup', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Please fill out all fields." });
    }

    // Check if the user email already exists
    const userExists = USERS_DB.find(user => user.email === email);
    if (userExists) {
        return res.status(400).json({ error: "An account with this email already exists." });
    }

    // Save the new user (Note: production apps must hash this password first)
    USERS_DB.push({ email, password });
    
    return res.status(201).json({ message: "Registration successful." });
});

// 2. SIGN IN (Log In) ROUTE
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Please fill out all fields." });
    }

    // Search our list for the matching account
    const user = USERS_DB.find(u => u.email === email && u.password === password);

    if (user) {
        return res.status(200).json({ 
            message: "Login successful", 
            token: "fake-jwt-token-xyz123" 
        });
    } else {
        return res.status(401).json({ error: "Invalid email or password." });
    }
});

app.listen(3000, () => {
    console.log('Backend server running on http://localhost:3000');
});
