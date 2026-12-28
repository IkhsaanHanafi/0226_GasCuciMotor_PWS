const cdn = 'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14';

module.exports = `<!doctype html><title>GasCuciMotor API</title>
<link rel="stylesheet" href="${cdn}/swagger-ui.css"><div id="ui"></div>
<script src="${cdn}/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({ url: '/openapi.json', dom_id: '#ui' })</script>`;