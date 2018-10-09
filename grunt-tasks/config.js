module.exports = {
    /* General config */
    app: '_app',
    tmp: '.tmp',
    dist: '_site',
    baseurl: '/developers',

    /* carto-js config */
    'carto-js': {
      repo: 'git://github.com/CartoDB/carto.js.git',
      path: '/carto-js',
      data: '/_data',
      branch: '',
      tag: 'v4.1.5'
    },
    /* carto-js v3 config */
    'carto-js-v3': {
       repo: 'git://github.com/CartoDB/carto.js.git',
       path: '/carto-js/v3',
       data: '/_data',
       branch: '95-v3-devcenter',
       tag: '',
       version: 'v3'
     },
    /* auth-api config */
    'auth-api': {
      repo: 'git://github.com/CartoDB/cartodb.git',
      folder: 'cartodb',
      path: '/auth-api',
      data: '/_data',
      branch: 'developer-center',
      tag: '',
      version: '' // empty if current
    },
    /* cartoframes config */
    'cartoframes': {
      repo: 'git://github.com/CartoDB/cartoframes.git',
      path: '/cartoframes',
      data: '/_data',
      branch: 'documentation',
      tag: '',
      version: '' // empty if current
    },

    /* carto-vl config */
    'carto-vl': {
      repo: 'git://github.com/CartoDB/carto-vl.git',
      folder: 'carto-vl',
      path: '/carto-vl',
      data: '/_data',
      branch: '',
      version: 'v0.8.0',
      cdn: '', // 'branches/my-branch-name' | 'v1.2.3' | leave empty
      tag: 'v0.9.0',
      releases: ['v.0.9.0', 'v.0.8.0']
    },

    'carto-vl-v0.8.0': {
      repo: 'git://github.com/CartoDB/carto-vl.git',
      path: '/carto-vl/v0.8.0',
      data: '/_data',
      branch: '',
      version: 'v0.8.0',
      cdn: '', // 'branches/my-branch-name' | 'v1.2.3' | leave empty
      tag: 'v0.8.0'
    },
    /* airship config */
    'airship': {
      repo: 'git://github.com/CartoDB/airship.git',
      folder: 'airship',
      path: '/airship',
      data: '/_data',
      branch: 'master',
      tag: '',
      libVersion: 'v1.0.0-beta.0'
    },
     /* data-observatory config */
    'data-observatory': {
      repo: 'git://github.com/CartoDB/observatory-extension.git',
      folder: 'data-observatory',
      path: '/data-observatory',
      data: '/_data',
      branch: 'master',
      tag: ''
    },
    /* data-services-api config */
    'data-services-api': {
      repo: 'git://github.com/CartoDB/dataservices-api.git',
      folder: 'data-services-api',
      path: '/data-services-api',
      data: '/_data',
      branch: 'developer-center',
      tag: '',
      version: '' // empty if current
    },
    /* import-api config */
    'import-api': {
      repo: 'git://github.com/CartoDB/cartodb.git',
      folder: 'import-api',
      path: '/import-api',
      data: '/_data',
      branch: 'developer-center',
      tag: '',
      version: '' // empty if current
    },
    /* maps-api config */
    'maps-api': {
      repo: 'git://github.com/CartoDB/Windshaft-cartodb.git',
      folder: 'maps-api',
      path: '/maps-api',
      data: '/_data',
      branch: 'developer-center',
      tag: '',
      version: '' // empty if current
    },
    /* mobile-sdk config */
    'mobile-sdk': {
      repo: 'git://github.com/CartoDB/mobile-sdk.git',
      folder: 'mobile-sdk',
      path: '/mobile-sdk',
      data: '/_data',
      branch: 'doc-refactor-tabs',
      tag: '',
      version: '' // empty if current
    },
    /* on-premises config */
    'on-premises': {
      repo: 'git://github.com/CartoDB/onpremises.git',
      folder: 'on-premises',
      path: '/on-premises',
      data: '/_data',
      branch: 'master',
      tag: '',
      version: '' // empty if current
    },
    'on-premises-private': {
      repo: 'git://github.com/CartoDB/onpremises.git',
      folder: 'on-premises-private',
      path: '/on-premises-private',
      data: '/_data',
      branch: 'master',
      tag: '',
      version: '' // empty if current
    },
    /* python-sdk config */
    'python-sdk': {
      repo: 'git://github.com/CartoDB/carto-python.git',
      folder: 'python-sdk',
      path: '/python-sdk',
      data: '/_data',
      branch: 'master',
      tag: '',
      version: '' // empty if current
    },
    /* sql-api config */
    'sql-api': {
      repo: 'git://github.com/CartoDB/CartoDB-SQL-API.git',
      folder: 'sql-api',
      path: '/sql-api',
      data: '/_data',
      branch: 'developer-center',
      tag: '',
      version: '' // empty if current
    },
    /* torque-js config */
    'torque-js': {
      repo: 'git://github.com/CartoDB/torque.git',
      folder: 'torque-js',
      path: '/torque-js',
      data: '/_data',
      branch: 'developer-center',
      tag: '',
      version: '' // empty if current
    },
    /* STYLING */
    'cartocss': {
      repo: 'git://github.com/CartoDB/cartodb.git',
      folder: 'styling',
      path: '/styling',
      data: '/_data',
      branch: 'developer-center',
      version: '' // empty if current
    },
    'turbocarto': {
      repo: 'git@github.com:CartoDB/turbo-carto.git',
      folder: 'styling',
      path: '/styling',
      data: '/_data',
      branch: 'developer-center',
      version: '' // empty if current
    },
    'cartocolors': {
      repo: 'https://github.com/CartoDB/CartoColor.wiki.git',
      folder: 'styling',
      path: '/styling',
      data: '/_data',
      branch: '',
      version: '' // empty if current
    }
  }
