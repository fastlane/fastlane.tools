const gulp = require('gulp');
const webpack = require('webpack-stream');
const PluginError = require('plugin-error');
const config = require('../config');

let cfg = process.env.NODE_ENV == 'production' ? 'prod' : 'config';

gulp.task('build_js', function() {
  return gulp.src(config.Path.JS_ENTRY)
    .pipe(webpack(require(`../../webpack.prod`)))
    .on('error', function handleError() {
      console.log(new PluginError('JS', 'Error', { showStack: true }))
      this.emit('end');
    })
    .pipe(gulp.dest(config.Path.JS_OUT_DIR));
})