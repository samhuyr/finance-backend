const router = require('express').Router();
const ctrl = require('../controllers/users');
const auth = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');

router.use(auth);
router.get('/',              requirePermission('*'), ctrl.list);
router.patch('/:id/status', requirePermission('*'), ctrl.updateStatus);
router.patch('/:id/role',   requirePermission('*'), ctrl.updateRole);

module.exports = router;