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