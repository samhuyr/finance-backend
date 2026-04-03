const UserService = require('../services/users');

exports.list = (req, res, next) => {
  try { res.json(UserService.listUsers()); } catch (e) { next(e); }
};

exports.updateStatus = (req, res, next) => {
  try { res.json(UserService.updateStatus(req.params.id, req.body.status)); } catch (e) { next(e); }
};

exports.updateRole = (req, res, next) => {
  try { res.json(UserService.updateRole(req.params.id, req.body.role)); } catch (e) { next(e); }
};