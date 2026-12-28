const { Op } = require('sequelize');
const { fail, wrap } = require('./http');
const { isId, str } = require('./validate');

// pabrik router CRUDS yang dipakai semua fitur
module.exports = ({ model, search, prepare, scope = () => ({}), hide = [], guard = {} }) => {
  const router = require('express').Router();
  const clean = (row) => {
    const data = row.toJSON();
    hide.forEach((k) => delete data[k]);
    return data;
  };
  const find = async (req) => {
    const row = isId(req.params.id) && (await model.findOne({ where: { ...scope(req), id: req.params.id } }));
    if (!row) throw fail(404, 'Data tidak ditemukan');
    return row;
  };
  const use = (name) => guard[name] || [];

  router.get('/', use('read'), wrap(async (req, res) => {
    const q = str(req.query.search);
    const where = { ...scope(req) };
    if (q) where[Op.or] = search.map((f) => ({ [f]: { [Op.iLike]: `%${q}%` } }));
    res.json((await model.findAll({ where, order: [['id', 'ASC']] })).map(clean));
  }));
  router.get('/:id', use('read'), wrap(async (req, res) => res.json(clean(await find(req)))));
  router.post('/', use('create'), wrap(async (req, res) => {
    const data = await prepare(req.body || {}, req);
    res.status(201).json(clean(await model.create(data)));
  }));
  router.put('/:id', use('update'), wrap(async (req, res) => {
    const row = await find(req);
    const data = await prepare(req.body || {}, req, row);
    res.json(clean(await row.update(data)));
  }));
  router.delete('/:id', use('remove'), wrap(async (req, res) => {
    await (await find(req)).destroy();
    res.json({ message: 'Data berhasil dihapus' });
  }));
  return router;
};