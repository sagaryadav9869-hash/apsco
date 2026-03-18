// ─────────────────────────────────────────────────────────────────────────────
//  JWT Authentication Middleware
// ─────────────────────────────────────────────────────────────────────────────
import jwt from 'jsonwebtoken';

/**
 * Verifies the Bearer token in the Authorization header.
 * On success, attaches `req.user = { id, name, email, role }`.
 */
export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? 'Token expired.' : 'Invalid token.';
    return res.status(401).json({ message });
  }
}
