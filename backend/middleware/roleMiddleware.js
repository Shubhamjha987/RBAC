/**
 * @middleware authorize
 * Role-based access control (RBAC) middleware factory.
 * Must be used AFTER the `protect` middleware (which sets req.user).
 *
 * @param {...string} roles - Whitelisted roles (e.g., 'Admin', 'User')
 * @returns Express middleware that blocks unauthorized roles with 403
 *
 * Usage:
 *   router.delete('/:id', protect, authorize('Admin'), deleteUser)
 *   router.get('/', protect, authorize('Admin', 'Manager'), getAll)
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied — role '${req.user.role}' is not permitted to perform this action`,
      });
    }

    next();
  };
};

module.exports = { authorize };
