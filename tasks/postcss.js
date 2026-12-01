const postcss = require('postcss')
const autoprefixer = require('autoprefixer')

module.exports = function (grunt) {
  grunt.registerMultiTask('postcss', 'Process CSS files.', function () {
    const done = this.async()
    const options = this.options({
      processors: [autoprefixer()]
    })

    Promise.all(this.files.map(async (file) => {
      const src = file.src.filter((filepath) => grunt.file.exists(filepath))

      for (const filepath of src) {
        const dest = file.dest || filepath
        const input = grunt.file.read(filepath)
        const result = await postcss(options.processors).process(input, {
          from: filepath,
          to: dest
        })

        grunt.file.write(dest, result.css)
      }
    })).then(() => {
      done()
    }).catch((error) => {
      grunt.fatal(error.formatted || error)
      done(false)
    })
  })
}
