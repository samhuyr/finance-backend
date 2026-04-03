const { PERMISSIONS } = require('../config/constants');

const requirePermission = (permission) => (req, res, next) => {
  const perms = PERMISSIONS[req.user?.role] || [];
  if (perms.includes('*') || perms.includes(permission))
    return next();
  res.status(403).json({ error: 'Forbidden: insufficient permissions' });
};

module.exports = { requirePermission };