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
        pattern: /("|')\/dist\/umd\/index[\.min]*\.js("|')/g,
        replacement: _replaceJsVersion,
      }
    ],
  },
};

function _replaceJsVersion() {
  var cdnVersion = "";

  // github tag is created by release-it with '1.0.0' naming, but CDN version gets deployed with 'v1.0.0'...
  // thus, the 'v' preffix

  if (config["web-sdk"].cdn) {
    cdnVersion = config["web-sdk"].cdn;
  } else {

    var fileName = arguments[5]; // <<
    cdnVersion = utilString.versionFromPath(fileName) || 'v' + config["web-sdk"].tag;
  }

  return (
    config["web-sdk"].cdnURL.replace("%CDN%", cdnVersion) 
  );
}
