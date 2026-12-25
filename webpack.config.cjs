const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'sjpp.umd.js',
    library: {
      type: 'umd',
      name: 'MyLibrary'
    },
    globalObject: 'this'
  },
  mode: 'production'
}