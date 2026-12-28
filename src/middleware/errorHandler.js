module.exports = (err, req, res, next) => {
  if (!err.status) console.error(err);
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'Data sudah ada (duplikat)' });
  }
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(409).json({ message: 'Data masih dipakai atau referensinya tidak ditemukan' });
  }
  res.status(err.status || 500).json({ message: err.status ? err.message : 'Terjadi kesalahan pada server' });
};