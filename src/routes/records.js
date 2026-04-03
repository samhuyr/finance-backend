const router = require('express').Router();
const ctrl = require('../controllers/records');
const auth = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const validate = require('../middleware/validate');
const { createRecordSchema, updateRecordSchema } = require('../schemas/record.schema');

router.use(auth);
router.get('/',      requirePermission('records:read'),  ctrl.list);
router.post('/',     requirePermission('records:write'), validate(createRecordSchema), ctrl.create);
router.patch('/:id', requirePermission('records:write'), validate(updateRecordSchema), ctrl.update);
router.delete('/:id',requirePermission('*'),             ctrl.remove);

module.exports = router;    