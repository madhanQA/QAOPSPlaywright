module.exports = {
  default: {
    paths: ['Feature/**/*.feature'],
    require: [
      'Feature/Support/**/*.js',
      'Feature/Step Definition/**/*.js'
    ]
  }
};