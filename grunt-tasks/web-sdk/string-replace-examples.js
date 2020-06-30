var config = require("../config");
var utilString = require("./string-replace-util");

var files = [
  {
    expand: true,
    cwd: "web-sdk-repo/examples",
    src: "**/*.html",
    dest: "_app/web-sdk/_includes/examples/",
  },
];

config["web-sdk"].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: "web-sdk-repos/" + version + "/examples",
    src: "**/*.html",
    dest:
      '<%= config.app %>/<%= config["web-sdk"].path %>/' +
      version +
      "/_includes/examples/",
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [
      {
        pattern: /<script src=("|')[\.\.\/]*dist\/web-sdk[\.min]*\.js("|')><\/script>/g,
        replacement: _replaceJsVersion,
      },
      {
        pattern: /<link\shref=("|')[\.\.\/]*style\.css("|')\srel=("|')stylesheet("|')>/g,
        replacement: utilString.replaceExamplesCSS,
      },
      {
        pattern: /<link\srel=("|')stylesheet("|')\stype=("|')text\/css("|')\shref=("|')[\.\.\/]*style\.css("|')>/g,
        replacement: utilString.replaceExamplesCSS,
      },
    ],
  },
};

function _replaceJsVersion() {
  var cdnVersion = "";

  if (config["web-sdk"].cdn) {
    cdnVersion = config["web-sdk"].cdn;
  } else {
    var fileName = arguments[5]; // <<
    cdnVersion = utilString.versionFromPath(fileName) || config["web-sdk"].tag;
  }

  return (
    '<script src="' +
    config["web-sdk"].cdnURL.replace("%CDN%", cdnVersion) +
    '"></script>'
  );
}
