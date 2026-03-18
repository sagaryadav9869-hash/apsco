// ─────────────────────────────────────────────────────────────────────────────
//  Role-Based Access Control Middleware
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns a middleware that allows only the specified roles.
 * Must be used AFTER `authenticate`.
 * @param {...string} allowedRoles – e.g. 'executive', 'admin'
 */
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role(s): ${allowedRoles.join(', ')}.`,
      });
    }
    next();
  };
}
