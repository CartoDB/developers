var config = require('../config');
var utilString = require('./string-replace-util');

var files = [{
    expand: true,
    cwd: 'cartovl-repo/docs/guides',
    src: ['**/*.md', '!deprecated/*.md'],
    dest: '<%= config.app %>/carto-vl/_includes/guides/imported_content/'
}];

config['carto-vl'].releases.forEach(function (version) {
    files.push({
        expand: true,
        cwd: 'cartovl-repos/' + version + '/docs/guides',
        src: ['**/*.md', '!deprecated/*.md'],
        dest: '<%= config.app %><%= config["carto-vl"].path %>/' + version + '/_includes/guides/imported_content/'
    });
});

module.exports = {
    files: files,
    options: {
        replacements: [{
            pattern: /%VERSION%/g,
            replacement: function () {
                var fileName = arguments[3];
                return utilString.versionFromPath(fileName) || config['carto-vl'].tag;
            }
        }, {
            pattern: /\/developers\/carto-vl\/examples/g,
            replacement: function () {
                var versionPrefix = _versionPrefixToReplaceSlug(arguments[3]);
                return '/developers/carto-vl/' + versionPrefix + 'examples';
            }
        },
        {
            pattern: /\/developers\/carto-vl\/guides/g,
            replacement: function () {
                var versionPrefix = _versionPrefixToReplaceSlug(arguments[3]);
                return '/developers/carto-vl/' + versionPrefix + 'guides';
            }
        },
        {
            pattern: /\/developers\/carto-vl\/reference/g,
            replacement: function () {
                var versionPrefix = _versionPrefixToReplaceSlug(arguments[3]);
                return '/developers/carto-vl/' + versionPrefix + 'reference';
            }
        },
        {
            pattern: /<link\shref=("|')[\.\.\/]*style\.css("|')\srel=("|')stylesheet("|')>/g,
            replacement: utilString.replaceExamplesCSS
        }, {
            pattern: /<link\srel=("|')stylesheet("|')\stype=("|')text\/css("|')\shref=("|')[\.\.\/]*style\.css("|')>/g,
            replacement: utilString.replaceExamplesCSS
        }]
    }
};


function _versionPrefixToReplaceSlug(fileName) {
    var version = utilString.versionFromPath(fileName);

    // eg. if current tag = v1.1.1, use just '/carto-vl/examples/' not '/carto-vl/v1.1.1/examples/'
    var isNotDefault = version !== config['carto-vl'].tag;
    var versionPrefix = (version && isNotDefault) ? version + '/' : '';

    return versionPrefix;
}
