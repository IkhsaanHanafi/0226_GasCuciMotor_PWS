const service = require('../services/auth.service');
const { wrap } = require('../utils/http');

exports.register = wrap(async (req, res) => res.status(201).json(await service.register(req.body || {})));
exports.login = wrap(async (req, res) => res.json(await service.login(req.body || {})));
exports.refresh = wrap(async (req, res) => res.json(await service.refresh(req.body || {})));
exports.logout = wrap(async (req, res) => res.json(await service.logout(req.user.id, req.body || {})));