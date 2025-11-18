const jwt = require("jsonwebtoken");

// Middleware to protect routes by verifying JWT tokens
module.exports = function (req, res, next) {
  // Get token from Authorization header (Bearer token)
  const raw = req.header("Authorization") || "";
  const token = raw.startsWith("Bearer ") ? raw.slice(7) : raw;

  // If no token is provided, deny access
  if (!token)
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });

  try {
    // Verify token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded payload (e.g., { username }) to request object
    req.user = decoded;

    // Call next middleware / route handler
    next();
  } catch (err) {
    // Token is invalid or expired
    return res.status(401).json({ message: "Invalid token" });
  }
};
