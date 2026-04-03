const AnalyticsService = require('../services/analytics');

exports.summary    = (req, res, next) => { try { res.json(AnalyticsService.getSummary()); } catch(e) { next(e); } };
exports.byCategory = (req, res, next) => { try { res.json(AnalyticsService.getByCategory()); } catch(e) { next(e); } };
exports.trends     = (req, res, next) => { try { res.json(AnalyticsService.getMonthlyTrends()); } catch(e) { next(e); } };
exports.recent     = (req, res, next) => { try { res.json(AnalyticsService.getRecent(req.query.limit)); } catch(e) { next(e); } };