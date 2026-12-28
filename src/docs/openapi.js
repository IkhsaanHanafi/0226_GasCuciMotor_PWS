const body = (props) => ({
  content: {
    'application/json': {
      schema: {
        type: 'object',
        properties: Object.fromEntries(Object.entries(props).map(([k, v]) => [k, { type: 'string', example: v }])),
      },
    },
  },
});
const post = (summary, props, extra) => ({
  post: { tags: ['auth'], summary, requestBody: body(props), responses: { 200: { description: 'Berhasil' } }, ...extra },
});

module.exports = {
  openapi: '3.0.3',
  info: { title: 'GasCuciMotor API', version: '1.0.0' },
  components: { securitySchemes: { bearer: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  paths: {
    '/auth/register': post('Daftar', { nama: 'Budi', email: 'budi@x.com', password: 'secret1' }, {
      responses: { 201: { description: 'Berhasil' }, 400: { description: 'Input salah' }, 409: { description: 'Email dobel' } },
    }),
    '/auth/login': post('Login', { email: 'budi@x.com', password: 'secret1' }),
    '/auth/refresh': post('Perbarui access token', { refreshToken: 'tempel_di_sini' }),
    '/auth/logout': post('Logout', { refreshToken: 'tempel_di_sini' }, { security: [{ bearer: [] }] }),
  },
};

// dokumentasi CRUDS untuk tiap fitur
const secure = [{ bearer: [] }];
const id = [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }];
const ok = { 200: { description: 'Berhasil' }, 400: { description: 'Input salah' }, 401: { description: 'Belum login' }, 403: { description: 'Akses ditolak' }, 404: { description: 'Tidak ditemukan' } };
const crudDocs = (path, createBody, updateBody = createBody) => {
  const tags = [path];
  const op = (summary, extra) => ({ tags, summary, security: secure, responses: ok, ...extra });
  module.exports.paths[`/${path}`] = {
    get: op(`Daftar dan cari ${path}`, { parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }] }),
    post: op(`Tambah ${path}`, { requestBody: body(createBody), responses: { ...ok, 201: { description: 'Dibuat' } } }),
  };
  module.exports.paths[`/${path}/{id}`] = {
    get: op(`Detail ${path}`, { parameters: id }),
    put: op(`Ubah ${path}`, { parameters: id, requestBody: body(updateBody) }),
    delete: op(`Hapus ${path}`, { parameters: id }),
  };
};
crudDocs('layanan', { nama: 'Cuci Biasa', deskripsi: 'Cuci body', harga: '15000', durasi_menit: '20' });
crudDocs('karyawan', { nama: 'Andi', no_hp: '08123456789' });
crudDocs('customers', { nama: 'Sari', email: 'sari@x.com', password: 'secret1', no_hp: '0812000111' });
crudDocs('motor', { plat: 'AB1234CD', merk: 'Honda', tipe: 'Beat', warna: 'Hitam', user_id: '1' });
crudDocs('pesanan', { motor_id: '1', layanan_id: '1', catatan: 'Cepat ya' }, { status: 'dicuci', karyawan_id: '1', status_bayar: 'lunas' });