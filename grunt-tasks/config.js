module.exports = {
    /* General config */
    app: '_app',
    tmp: '.tmp',
    dist: '_site',
    baseurl: '/documentation',
    /* carto-js config */
    'carto-js': {
      repo: 'git://github.com/CartoDB/cartodb.js.git',
      path: '/carto-js',
      data: '/_data',
      branch: 'v4',
      tag: 'v4.0.0-beta.25'
    },
    /* auth-api config */
    'auth-api': {
      repo: 'git://github.com/CartoDB/cartodb.git',
      folder: 'cartodb',
      path: '/auth-api',
      data: '/_data',
      branch: '13178AuthApiDocumentation',
      tag: ''
    }
  }
