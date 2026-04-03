const RecordService = require('../services/records');

exports.list = (req, res, next) => {
  try { res.json(RecordService.listRecords(req.query)); } catch (e) { next(e); }
};

exports.create = (req, res, next) => {
  try { res.status(201).json(RecordService.createRecord(req.body, req.user.id)); } catch (e) { next(e); }
};

exports.update = (req, res, next) => {
  try { res.json(RecordService.updateRecord(req.params.id, req.body)); } catch (e) { next(e); }
};

exports.remove = (req, res, next) => {
  try { res.json(RecordService.softDeleteRecord(req.params.id)); } catch (e) { next(e); }
};