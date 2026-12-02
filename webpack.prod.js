const config = require('./webpack.config');

// Production mode minifies with webpack's built-in Terser.
module.exports = Object.assign({}, config, { mode: 'production' });
