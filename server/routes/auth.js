const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();


const SECRET = "smartportalkey";


const users = [
{ username: "admin", password: "admin123", role: "admin" },
{ username: "user", password: "user123", role: "user" }
];


router.post('/login', (req, res) => {
const { username, password } = req.body;


const user = users.find(
u => u.username === username && u.password === password
);

if (!user)
return res.status(401).json({ message: "Invalid credentials" });


const token = jwt.sign(
{ username: user.username, role: user.role },
SECRET,
{ expiresIn: '1h' }
);


res.json({ token, role: user.role });
});


module.exports = router;