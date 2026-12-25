const path = require('path');

const common = {
  entry: './src/index.js',
  mode: 'production'
}

module.exports = [
  {
    ...common,
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'sjpp.umd.js',
      library: {
        type: 'umd',
        name: 'MyLibrary'
      },
      globalObject: 'this'
    }
  },
  {
    ...common,
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'sjpp.esm.js',
      library: {
        type: 'module'
      }
    },
    experiments: {
      outputModule: true
    }
  }
]