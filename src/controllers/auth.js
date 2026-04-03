const AuthService = require('../services/auth');

exports.register = (req, res, next) => {
  try { res.status(201).json(AuthService.register(req.body)); }
  catch (e) { next(e); }
};

exports.login = (req, res, next) => {
  try { res.json(AuthService.login(req.body)); }
  catch (e) { next(e); }
};