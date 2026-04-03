const router = require('express').Router();
const ctrl = require('../controllers/dashboard');
const auth = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');

router.use(auth);
router.get('/summary',     requirePermission('dashboard:read'),   ctrl.summary);
router.get('/by-category', requirePermission('dashboard:read'),   ctrl.byCategory);
router.get('/trends',      requirePermission('dashboard:trends'), ctrl.trends);
router.get('/recent',      requirePermission('dashboard:read'),   ctrl.recent);

module.exports = router;