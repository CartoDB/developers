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
      // TODO: check proper replacement, considering cdn
      // {
      //   pattern: /<script src=("|')[\.\.\/]*dist\/web-sdk[\.min]*\.js("|')><\/script>/g,
      //   replacement: _replaceJsVersion,
      // }
      {
        //  TODO TEMPORAL REPLACEMENT WITH 'DEVELOP' VERSION IN ALL CASES
        pattern: /("|')\/dist\/umd\/index[\.min]*\.js("|')/g,
        replacement: '"https://web-sdk-git-develop.carto-frontend.now.sh/umd"',
      }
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
