exports.isId = (v) => /^[0-9]+$/.test(String(v));

exports.isDate = (v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v))) return false;
  const d = new Date(v);
  return !isNaN(d) && d.toISOString().startsWith(v);
};

exports.isEmail = (v) =>
  /^[a-z0-9]+([._+-][a-z0-9]+)*@([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(String(v));

exports.isPhone = (v) => /^08\d{8,11}$/.test(String(v));

exports.isName = (v) => /^\p{L}[\p{L} .'-]{1,99}$/u.test(String(v).trim());

exports.isPosInt = (v) => /^[0-9]+$/.test(String(v)) && Number(v) > 0;

exports.str = (v) => (typeof v === 'string' ? v.trim() : '');

exports.today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });