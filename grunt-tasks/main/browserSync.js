var config = require('../config')
module.exports = {
  options: {
    notify: false,
    background: true,
    watchOptions: {
      ignored: ''
    }
  },
  livereload: {
    options: {
      files: [
        '<%= config.dist %><%= config.baseurl %>/{,*/}*.html',
        '<%= config.tmp %><%= config.baseurl %>/css/{,*/}*.css',
        '<%= config.dist %><%= config.baseurl %>/img/{,*/}*',
        '<%= config.tmp %><%= config.baseurl %>/js/{,*/}*.js'
      ],
      port: 9000,
      server: {
        baseDir: [config.tmp, config.dist],
        routes: {
          '/bower_components': './bower_components'
        }
      },
      middleware: function (req, res, next) {
        if (req.url === '/') {
          res.writeHead(301, { Location: '/developers' });
          res.end();
        }
        return next();
      }
    }
  },
  dev: {
    options: {
      files: [
        '<%= config.dist %><%= config.baseurl %>/{,*/}*.html',
        '<%= config.tmp %><%= config.baseurl %>/css/{,*/}*.css',
        '<%= config.dist %><%= config.baseurl %>/img/{,*/}*',
        '<%= config.tmp %><%= config.baseurl %>/js/{,*/}*.js',
        '<%= config.tmp %><%= config.baseurl %>/spec/{,*/}*.js'
      ],
      port: 9000,
      server: {
        baseDir: [config.tmp, './_test', config.dist],
        routes: {
          '/bower_components': './bower_components'
        }
      }
    }
  },
  test: {
    options: {
      background: false,
      port: 9000,
      server: {
        baseDir: [config.tmp, './_test', config.dist],
        routes: {
          '/bower_components': './bower_components'
        }
      }
    }
  },
  dist: {
    options: {
      background: false,
      server: '<%= config.dist %>'
    }
  }
}