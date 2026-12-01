const path = require('path')
const sass = require('sass')

// @liquid-js/sass-inline-svg v3 is an ES module that targets the modern Sass
// API, so it is loaded lazily with a dynamic import.
let inlinerModule

async function inlineSvgFunctions () {
  if (!inlinerModule) {
    inlinerModule = await import('@liquid-js/sass-inline-svg')
  }

  const inliner = inlinerModule.inliner('./svg', {
    optimize: true,
    encodingFormat: 'uri'
  })

  return {
    'inline-svg($path, $selectors: null)': (args) => {
      const value = inliner(args)

      // The inliner returns a quoted Sass string, which Sass would serialize
      // as "url(\"data:...\")". That is a plain string, not a url() token, so
      // it would be dropped as an invalid background-image. Re-wrap the
      // unquoted text to keep the historical output.
      return new sass.SassString(value.text, { quotes: false })
    }
  }
}

module.exports = function (grunt) {
  grunt.registerMultiTask('sass', 'Compile Sass to CSS', async function () {
    const done = this.async()
    const options = this.options({
      style: 'compressed',
      sourceMap: false
    })

    try {
      const functions = await inlineSvgFunctions()

      for (const file of this.files) {
        const src = file.src.filter((filepath) => {
          if (path.basename(filepath)[0] === '_') {
            return false
          }

          return grunt.file.exists(filepath)
        })

        for (const filepath of src) {
          const result = sass.compile(filepath, Object.assign({}, options, { functions }))
          grunt.file.write(file.dest || filepath, result.css)
        }
      }

      done()
    } catch (error) {
      grunt.fatal(error.formatted || error)
      done(false)
    }
  })
}
