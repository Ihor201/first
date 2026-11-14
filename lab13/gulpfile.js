'use strict';

const gulp      = require('gulp');
const sass      = require('gulp-sass')(require('sass'));
const cssnano   = require('gulp-cssnano');
const concat    = require('gulp-concat');
const uglify    = require('gulp-uglify');
const rename    = require('gulp-rename');
const imagemin  = require('gulp-imagemin');
const { deleteAsync } = require('del');

// ====================================================
// Шляхи до файлів
// ====================================================
const paths = {
  scss: {
    src:  'src/scss/**/*.scss',
    dest: 'dist/css/'
  },
  js: {
    src:  'src/js/**/*.js',
    dest: 'dist/js/'
  },
  images: {
    src:  'src/img/**/*.{png,jpg,jpeg,gif,svg}',
    dest: 'dist/img/'
  }
};

// ====================================================
// Таск: видалення папки dist (очищення)
// ====================================================
async function clean() {
  return deleteAsync(['dist']);
}

// ====================================================
// Таск: компіляція SCSS → CSS + мінімізація
// ====================================================
function styles() {
  return gulp
    .src('src/scss/style.scss')
    .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
    .pipe(gulp.dest(paths.scss.dest))          // зберегти розгорнутий CSS
    .pipe(cssnano())                            // мінімізація CSS
    .pipe(rename({ suffix: '.min' }))           // перейменувати у style.min.css
    .pipe(gulp.dest(paths.scss.dest));          // зберегти мінімізований
}

// ====================================================
// Таск: конкатенація + мінімізація JavaScript
// ====================================================
function scripts() {
  return gulp
    .src(paths.js.src)
    .pipe(concat('main.js'))                    // об'єднати всі JS-файли
    .pipe(gulp.dest(paths.js.dest))             // зберегти об'єднаний
    .pipe(uglify())                             // мінімізація JS
    .pipe(rename({ suffix: '.min' }))           // перейменувати у main.min.js
    .pipe(gulp.dest(paths.js.dest));            // зберегти мінімізований
}

// ====================================================
// Таск: оптимізація зображень
// ====================================================
function images() {
  return gulp
    .src(paths.images.src)
    .pipe(imagemin([
      imagemin.gifsicle({ interlaced: true }),
      imagemin.mozjpeg({ quality: 80, progressive: true }),
      imagemin.optipng({ optimizationLevel: 5 }),
      imagemin.svgo({ plugins: [{ removeViewBox: true }] })
    ]))
    .pipe(gulp.dest(paths.images.dest));
}

// ====================================================
// Таск: автоматичний перегляд файлів (watch)
// ====================================================
function watch() {
  gulp.watch(paths.scss.src,   styles);
  gulp.watch(paths.js.src,     scripts);
  gulp.watch(paths.images.src, images);
}

// ====================================================
// Складений таск: збірка проекту
// ====================================================
const build = gulp.series(
  clean,
  gulp.parallel(styles, scripts, images)
);

// ====================================================
// Таск за замовчуванням: build + watch
// ====================================================
const defaultTask = gulp.series(build, watch);

// Експорт тасків
exports.clean   = clean;
exports.styles  = styles;
exports.scripts = scripts;
exports.images  = images;
exports.watch   = watch;
exports.build   = build;
exports.default = defaultTask;
