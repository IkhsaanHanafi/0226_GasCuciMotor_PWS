exports.fail = (status, message) => Object.assign(new Error(message), { status });
exports.wrap = (fn) => (req, res, next) => fn(req, res).catch(next);