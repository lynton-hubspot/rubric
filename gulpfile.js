/* jshint esversion: 9 */

// Basic plugins
const gulp = require('gulp');
const concat = require('gulp-concat');
const rename = require('gulp-rename');
const plumber = require('gulp-plumber');
const livereload = require('gulp-livereload');

// Image-related plugins
const imagemin = require('gulp-imagemin');
const newer = require('gulp-newer');

// JS-related plugins
const jshint = require('gulp-jshint');
const babel = require('gulp-babel');
const uglify = require('gulp-uglify');
const vueComponent = require('gulp-vue-single-file-component');
const babelConfig = {
  presets: ['@babel/env'],
  plugins: [
    '@babel/plugin-transform-object-assign',
    '@babel/plugin-transform-async-to-generator',
    '@babel/plugin-transform-modules-umd'
  ]
};

// CSS-related plugins
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const pxtorem = require('postcss-pxtorem');
const sass = require('gulp-dart-sass');
const sassGlob = require('gulp-sass-glob');
const cleanCss = require('@aptuitiv/gulp-clean-css');
const postcssPlugins = [
  autoprefixer(),
  pxtorem({
    mediaQuery: true,
  }),
];

// HubSpot CLI tools stuff
const path = require('path');
const { getCwd } = require('@hubspot/local-dev-lib/path');
const { downloadFileOrFolder } = require('@hubspot/local-dev-lib/fileMapper');
const Logger = require('@hubspot/local-dev-lib/logger');
const { getUploadableFileList } = require('@hubspot/cli/lib/upload');
const { uploadFolder } = require('@hubspot/local-dev-lib/cms/uploadFolder');
const { watch } = require('@hubspot/local-dev-lib/cms/watch');

// Misc plugins
const gap = require('gulp-append-prepend');
const headerComment = require('gulp-header-comment');
const jsonFormat = require('gulp-json-format');
const order = require('gulp-order');

// Import theme settings
const package = require('./package.json');

/**
 * Global Sass importer function to enable linking to files
 * in node_modules with ~.
 */
const sassImporter = (url, prev, done) => {
  if (url.startsWith('~')) {
    url = path.resolve('node_modules', url.substr(1));
  } else if (url.startsWith('src/scss/')) {
    url = path.resolve('src/scss', url.replace('src/scss/', ''));
  }

  return { file: url };
}

// Check to make sure everything is set in package.json.
Logger.setLogLevel(Logger.LOG_LEVEL.LOG);
let configErrors = [];
if (package.contributors.length < 1 || package.contributors[0].name === "Your Name") {
  configErrors.push('There needs to be at least one contributor!');
}
if (!package.theme) {
  configErrors.push('Add a theme name, unique to this project!');
}
if (package.ignoreConfigErrors !== true && configErrors.length > 0) {
  configErrors = configErrors.join('\n');
  Logger.logger.error(configErrors);
  process.exit(1);
}

/**
 * Print errors to the console instead of crashing.
 */
function onError(err) {
  Logger.logger.error(err.toString());
  this.emit('end');
}

function mainAssetName(type, dev = false) {
  const parts = ['theme', type];
  const extension = type === 'style' ? 'css' : 'js';
  if (package.branch) parts.push(package.branch);
  if (dev) parts.push('dev');
  return `${parts.join('-')}.${extension}`;
}

const paths = {
  theme: 'theme',
  mainStyle: {
    src: 'src/scss/main.scss',
    scss: 'src/scss/**/*.scss',
    path: 'theme/assets/css',
    dist: mainAssetName('style'),
    dev: mainAssetName('style', true)
  },
  mainScript: {
    src: 'src/js/main.js',
    path: 'theme/assets/js',
    dist: mainAssetName('script'),
    dev: mainAssetName('script', true)
  },
  otherScripts: {
    src: ['src/js/**/*.js', '!src/js/theme.js'],
    path: 'theme/assets/js'
  },
  modules: {
    styles: 'theme/pages/modules/**/module.scss',
    scripts: 'theme/pages/modules/**/module.src.js',
    json: 'theme/pages/modules/**/*.json',
    path: 'theme/pages/modules'
  },
  images: {
    theme: {
      src: 'src/images/**/*.{jpg,gif,png,svg}',
      dest: 'theme/assets/images'
    },
    screenshots: {
      src: 'src/screenshots/**/*.{jpg,gif,png,svg}',
      dest: 'theme/assets/screenshots'
    },
    fileManager: {
      src: 'file-manager/original/**/*.{jpg,gif,png,svg}',
      dest: 'file-manager/optimized'
    }
  },
  vue: {
    src: 'src/vue-components/**/*.vue',
    path: 'theme/assets/vue-components'
  }
};

// Save the current time so only files saved *after* running Gulp get processed
let start = new Date().valueOf();

/**
 * Compile the main SCSS file to theme-style.css.
 * - Run Stylelint to check code style (pay attention to the console!).
 * - Use Sass to compile from SCSS.
 * - Run clean-css to minify.
 * - Run PostCSS to run Autoprefixer.
 * - Add a comment and wrap the whole thing in {% raw %} HubL tags.
 * Runs on watch.
 */
function mainStyle() {
  return gulp.src(paths.mainStyle.src)
    .pipe(plumber({
      errorHandler: onError
    }))
    .pipe(sassGlob())
    .pipe(sass({
      importer: sassImporter,
      includePaths: [
        'src/scss',
        'node_modules'
      ]
    }))
    .pipe(postcss(postcssPlugins))
    .pipe(rename(paths.mainStyle.dev))
    .pipe(gulp.dest(paths.mainStyle.path))
    .pipe(cleanCss())
    .pipe(headerComment(`
      HEADS UP!

      This file was automatically generated.
      We don't recommend you edit this file directly, or future updates might overwrite your changes.
      Any customizations should be kept in a separate CSS file.
    `))
    .pipe(gap.prependText('{% raw %}'))
    .pipe(gap.appendText('{% endraw %}'))
    .pipe(rename(paths.mainStyle.dist))
    .pipe(gulp.dest(paths.mainStyle.path));
}

/**
 * Compile the main JS file to theme-script.js.
 * - Pull in all JS files linked from jsPaths in package.json.
 * - Run Bublé to transpile ES6 syntax into ES5 syntax for old-browser compatibility.
 * - Run Uglify to minify.
 * - Add a comment and wraps the whole thing in {% raw %} HubL tags.
 * Runs on watch.
 * */
function mainScript() {
  return gulp.src(paths.mainScript.src)
    .pipe(plumber({
      errorHandler: onError
    }))
    .pipe(jshint.reporter('jshint-stylish'))
    .pipe(babel(babelConfig))
    .pipe(uglify())
    .pipe(gulp.src(package.jsPaths))
    .pipe(order([
      ...package.jsPaths,
      paths.mainScript.src
    ], { base: './' }))
    .pipe(concat(paths.mainScript.dist))
    .pipe(headerComment(`
      HEADS UP!

      This file was automatically generated.
      We don't recommend you edit this file directly, or future updates might overwrite your changes.
      Any customizations can be kept in a separate JS file.
    `))
    .pipe(gap.prependText('{% raw %}'))
    .pipe(gap.appendText('{% endraw %}'))
    .pipe(gulp.dest(paths.mainScript.path));
}

/**
 * Compile the main JS file to theme-script-dev.js.
 * - Run jshint for the main script file
 * - Pull in all JS files linked from jsPathsDev in package.json.
 * Runs on watch.
 * */
function mainScriptDev() {
  return gulp.src(paths.mainScript.src)
    .pipe(plumber({
      errorHandler: onError
    }))
    .pipe(jshint(package.jshintConfig))
    .pipe(jshint.reporter('jshint-stylish'))
    .pipe(gulp.src(package.jsPathsDev))
    .pipe(order([
      ...package.jsPathsDev,
      paths.mainScript.src
    ], { base: './' }))
    .pipe(gap.prependText('{% raw %}'))
    .pipe(gap.appendText('{% endraw %}'))
    .pipe(concat(paths.mainScript.dev))
    .pipe(gulp.dest(paths.mainScript.path))
}

/**
 * Compile js files other than theme.js and move them to theme/assets/js.
 * - Run Bublé to transpile ES6 syntax into ES5 syntax for old-browser compatibility.
 * - Run Uglify to minify.
 * - Add a comment and wraps the whole thing in {% raw %} HubL tags.
 * Runs on watch.
 * */
function otherScripts() {
  return gulp.src(paths.otherScripts.src, { since: gulp.lastRun(otherScripts) || start })
    .pipe(plumber({
      errorHandler: onError
    }))
    .pipe(babel(babelConfig))
    .pipe(uglify())
    .pipe(headerComment(`
      HEADS UP!

      This file was automatically generated.
      We don't recommend you edit this file directly, or future updates might overwrite your changes.
      Any customizations can be kept in a separate JS file.
    `))
    .pipe(gap.prependText('{% raw %}'))
    .pipe(gap.appendText('{% endraw %}'))
    .pipe(gulp.dest(paths.otherScripts.path));
}

/**
 * Go through all HS modules and turn any module.src.js files into
 * processed module.js files in the same folder.
 */
function moduleScripts() {
  return gulp.src(paths.modules.scripts, { since: gulp.lastRun(moduleScripts) || start })
    .pipe(plumber({
      errorHandler: onError
    }))
    .pipe(jshint(package.jshintConfig))
    .pipe(jshint.reporter('jshint-stylish'))
    .pipe(gap.prependText('(function () {'))
    .pipe(gap.appendText('})();'))
    .pipe(babel(babelConfig))
    .pipe(uglify())
    .pipe(headerComment(`
      This JavaScript was automatically generated from a source file.
      Editing this file directly isn't recommended; if you want to modify the functionality of this module,
      make a clone, contact the original developer for support, or make an external js file and attach it to the
      page or module.
    `))
    .pipe(rename(path => {
      path.basename = 'module';
    }))
    .pipe(gulp.dest(paths.modules.path))
}

/**
 * Go through all HS modules and turn any module.scss files into
 * processed module.css files in the same folder.
 * Runs on watch.
 */
function moduleStyles() {
  return gulp.src(paths.modules.styles, { since: gulp.lastRun(moduleStyles) || start })
    .pipe(plumber({
      errorHandler: onError
    }))
    .pipe(sassGlob())
    .pipe(sass({
      importer: sassImporter,
      includePaths: [
        'src/scss',
        'node_modules'
      ]
    }))
    .pipe(cleanCss())
    .pipe(postcss(postcssPlugins))
    .pipe(headerComment(`
      This CSS was automatically generated from a source file.
      Editing this file directly isn't recommended. Modifying the styles of this module can be done
      with an external stylesheet attached to the page or module.
    `))
    .pipe(gulp.dest(paths.modules.path));
}

/**
 * Run imagemin on all images in a given directory.
 * Proxied by themeImages and fileManagerImages
 */
function optimizeImages({ src, dest }) {
  return gulp.src(src, { encoding: false, since: gulp.lastRun(optimizeImages) || start })
    .pipe(newer(dest))
    .pipe(imagemin())
    .pipe(gulp.dest(dest));
}

/**
 * Optimize all images in /src/images and move them to /theme/assets/images.
 * Runs on watch.
 */
function themeImages() {
  return optimizeImages(paths.images.theme);
}

function screenshotImages() {
  return optimizeImages(paths.images.screenshots);
}

/**
 * Optimize all images in /file-manager/original and move them to /file-manager/optimized.
 * Runs on watch.
 * Does not upload to HubSpot, just optimizes the images.
 */
 function fileManagerImages() {
  return optimizeImages(paths.images.fileManager);
}

/**
 * Compile all Vue SFCs in src/vue-components and move them to theme/assets/vue-components.
 * Runs on watch.
 */
function vueComponents() {
  return gulp.src(paths.vue.src, { since: gulp.lastRun(vueComponents) || start })
    .pipe(vueComponent())
    .pipe(babel(babelConfig))
    .pipe(uglify())
    .pipe(rename({ extname: '.js' }))
    .pipe(gap.prependText('{% raw %}'))
    .pipe(gap.appendText('{% endraw %}'))
    .pipe(gulp.dest(paths.vue.path));
}


/**
 * Upload the theme folder to the portal specified in package.json.
 * @param {function} cb The Gulp callback.
 */
async function upload(cb) {
  const src = path.resolve(getCwd(), paths.theme);
  await uploadFolder(parseInt(package.portal), src, 'asset-marketplace/' + package.theme,
    {
      cwd: getCwd()
    },
    {
      convertFields: true
    },
    await getUploadableFileList(src, true)
  )
  cb();
}

/**
 * Format the JSON files that come from HubSpot to improve readability
 * and not mess up commits.
 */
function formatModuleJson() {
  return gulp.src(paths.modules.json)
    .pipe(jsonFormat(2))
    .pipe(gulp.dest(paths.modules.path))
}

/**
 * Fetch the current version of the theme folder from HubSpot, then
 * format all the JSON.
 * @param {function} cb The Gulp callback.
 */
function fetch(cb) {
  downloadFileOrFolder({
    accountId: parseInt(package.portal),
    src: "asset-marketplace/" + package.theme,
    dest: path.resolve(getCwd(), paths.theme),
    options: {
      overwrite: true
    }
  }).then(() => {
    formatModuleJson();
    cb();
  });
}

/**
 * Init gulp/HS watch and Livereload at the same time.
 * - Watch and compile SCSS and JS files in the src folder and move them to the theme folder.
 * - Optimize imges in the src/images folder and move them to the theme/assets/images folder.
 * - Watch and compile module.src.js and module.scss files in the theme/pages/modules folder.
 * - Start HS watch and upload changes in the theme folder to the design manager.
 * This runs as the default gulp function.
 * @param {function} cb The Gulp callback.
 */
function watchFiles(cb) {
  livereload.listen();

  gulp.watch(paths.mainStyle.scss, mainStyle);
  gulp.watch(paths.mainScript.src, gulp.parallel(mainScript, mainScriptDev));
  gulp.watch(paths.otherScripts.src, otherScripts);
  gulp.watch(paths.modules.scripts, moduleScripts);
  gulp.watch(paths.modules.styles, moduleStyles);
  gulp.watch(paths.vue.src, vueComponents);
  gulp.watch(paths.images.theme.src, themeImages);
  gulp.watch(paths.images.screenshots.src, screenshotImages);
  gulp.watch(paths.images.fileManager.src, fileManagerImages);

  let reload = null;
  const setReload = () => {
    clearTimeout(reload);
    // I can't find a way to detect when the upload is done from here, so
    // hopefully a 3-second delay is long enough. Adjust this number if you
    // find it's too short or too long.
    reload = setTimeout(livereload.reload, 3000);
  };
  watch(parseInt(package.portal), path.resolve(getCwd(), paths.theme), 'asset-marketplace/' + package.theme, {
    cwd: getCwd(),
    remove: true,
    disableInitial: true,
    commandOptions: {
      portal: parseInt(package.portal),
      convertFields: true
    }
  }).on('change', setReload);

  cb();

  console.log(`\n\x1b[35mDesign Tools:\x1b[0m \x1b[4mhttps://app.hubspot.com/design-manager/${package.portal}/\x1b[0m\n`);
}

// Start Gulp exports! Function summaries are below, see the function definitions
// for more detailed notes.

// Build and upload all theme assets
exports.build = gulp.series(
  (cb) => {
    // Unsetting start for this run so that all images get processed
    start = false;
    cb();
  },
  gulp.parallel(
    themeImages,
    screenshotImages,
    fileManagerImages,
    mainScript,
    mainScriptDev,
    otherScripts,
    mainStyle,
    moduleScripts,
    moduleStyles,
    vueComponents
  ),
  upload
);

// Build all styles/scripts (without upload).
exports.styles = gulp.parallel(mainStyle, moduleStyles);
exports.scripts = gulp.parallel(mainScript, otherScripts, moduleScripts, vueComponents, mainScriptDev);

// Compile all Vue single-file components.
exports.vue = vueComponents;

// Format all module JSON files.
exports.json = formatModuleJson;

// Optimize images in src/images (without upload).
exports.images = gulp.parallel(themeImages, fileManagerImages);

// Fetch current files from HubSpot.
exports.fetch = fetch;

// Watch and build files.
exports.watch = watchFiles;
exports.default = watchFiles;
