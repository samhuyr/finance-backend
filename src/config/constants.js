const PERMISSIONS = {
  viewer:  ['records:read', 'dashboard:read'],
  analyst: ['records:read', 'records:write', 'dashboard:read', 'dashboard:trends'],
  admin:   ['*'],
};

module.exports = { PERMISSIONS };   