exports.isId = (v) => /^[0-9]+$/.test(String(v));
exports.isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v)) && !isNaN(new Date(v).getTime());
exports.isEmail = (v) => /^\S+@\S+\.\S+$/.test(String(v));
exports.isPhone = (v) => /^[0-9]+$/.test(String(v));
exports.isPosInt = (v) => /^[0-9]+$/.test(String(v)) && Number(v) > 0;
exports.str = (v) => (typeof v === 'string' ? v.trim() : '');
exports.today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });