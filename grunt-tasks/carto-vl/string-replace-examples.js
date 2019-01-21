var config = require('../config');
var utilString = require('./string-replace-util');

var files = [{
    expand: true,
    cwd: 'cartovl-repo/examples',
    src: '**/*.html',
    dest: '_app/carto-vl/_includes/examples/'
}];

config['carto-vl'].releases.forEach(function (version) {
    files.push({
        expand: true,
        cwd: 'cartovl-repos/' + version + '/examples',
        src: '**/*.html',
        dest: '<%= config.app %>/<%= config["carto-vl"].path %>/' + version + '/_includes/examples/'
    })
});

module.exports = {
    files: files,
    options: {
        replacements: [{
            pattern: /<script src=("|')[\.\.\/]*dist\/carto-vl[\.min]*\.js("|')><\/script>/g,
            replacement: _replaceJsVersion
        }, {
            pattern: /<link\shref=("|')[\.\.\/]*style\.css("|')\srel=("|')stylesheet("|')>/g,
            replacement: utilString.replaceExamplesCSS
        }, {
            pattern: /<link\srel=("|')stylesheet("|')\stype=("|')text\/css("|')\shref=("|')[\.\.\/]*style\.css("|')>/g,
            replacement: utilString.replaceExamplesCSS
        }]
    }
}

function _replaceJsVersion() {
    var cdnVersion = '';

    if (config['carto-vl'].cdn) {
        cdnVersion = config['carto-vl'].cdn;
    } else {
        var fileName = arguments[5]; // <<
        cdnVersion = utilString.versionFromPath(fileName) || config['carto-vl'].tag;
        console.log('fileName: ', fileName, ' & cdnVersion: ', cdnVersion);

    }

    return "<script src='" + config['carto-vl'].cdnURL.replace('%CDN%', cdnVersion) + "'></script>";
}
