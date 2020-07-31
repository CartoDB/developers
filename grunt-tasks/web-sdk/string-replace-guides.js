var config = require("../config");
var utilString = require("./string-replace-util");

var files = [
  {
    expand: true,
    cwd: "web-sdk-repo/docs/guides",
    src: ["**/*.md"],
    dest: "<%= config.app %>/web-sdk/_includes/guides/imported_content/",
  },
];

config["web-sdk"].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: "web-sdk-repos/" + version + "/docs/guides",
    src: ["**/*.md"],
    dest:
      '<%= config.app %><%= config["web-sdk"].path %>/' +
      version +
      "/_includes/guides/imported_content/",
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [
      {
        pattern: /%VERSION%/g,
        replacement: function () {
          var fileName = arguments[3];
          return utilString.versionFromPath(fileName) || 'v' + config["web-sdk"].tag;
          
        },
      },
      {
        pattern: /\/developers\/web-sdk\/examples/g,
        replacement: function () {
          var versionPrefix = _versionPrefixToReplaceSlug(arguments[3]);
          return "/developers/web-sdk/" + versionPrefix + "examples";
        },
      },
      {
        pattern: /\/developers\/web-sdk\/guides/g,
        replacement: function () {
          var versionPrefix = _versionPrefixToReplaceSlug(arguments[3]);
          return "/developers/web-sdk/" + versionPrefix + "guides";
        },
      },
      {
        pattern: /\/developers\/web-sdk\/reference/g,
        replacement: function () {
          var versionPrefix = _versionPrefixToReplaceSlug(arguments[3]);
          return "/developers/web-sdk/" + versionPrefix + "reference";
        },
      },
      // {
      //   pattern: /<link\shref=("|')[\.\.\/]*style\.css("|')\srel=("|')stylesheet("|')>/g,
      //   replacement: utilString.replaceExamplesCSS,
      // },
      // {
      //   pattern: /<link\srel=("|')stylesheet("|')\stype=("|')text\/css("|')\shref=("|')[\.\.\/]*style\.css("|')>/g,
      //   replacement: utilString.replaceExamplesCSS,
      // },
    ],
  },
};

function _versionPrefixToReplaceSlug(fileName) {
  var version = utilString.versionFromPath(fileName);

  // eg. if current tag = v1.1.1, use just '/web-sdk/examples/' not '/web-sdk/v1.1.1/examples/'
  var isNotDefault = version !== config["web-sdk"].tag;
  var versionPrefix = version && isNotDefault ? version + "/" : "";

  return versionPrefix;
}
