const config = require('../config');
const gulp = require('gulp');
const rename = require('gulp-rename');
const sass = require('gulp-sass')(require('sass'));
const sassGlob = require('gulp-sass-glob');
const autoprefixer = require('gulp-autoprefixer').default;
const PluginError = require('plugin-error');

gulp.task('build_css', function() {
  return gulp
    // Compile SASS
    .src(config.Path.SASS_SOURCES)
    .pipe(sassGlob())
    .pipe(sass({
        outputStyle: 'compressed'
    }))
    .on('error', function handleError(e) {
      console.log(new PluginError('SCSS', e).message)
      this.emit('end');
    })
    .pipe(autoprefixer())
    .pipe(rename({
      suffix: '.min'
    }))
    .pipe(gulp.dest(config.Path.CSS_OUT_DIR))
});
