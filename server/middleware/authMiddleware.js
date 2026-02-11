const jwt = require('jsonwebtoken');
const SECRET = "smartportalkey";


function verifyToken(req, res, next) {
const token = req.headers['authorization'];


if (!token)
return res.status(403).json({ message: "Access denied" });


try {
const decoded = jwt.verify(token, SECRET);
req.user = decoded;
next();
} catch (err) {
res.status(401).json({ message: "Invalid token" });
}
}


module.exports = verifyToken;