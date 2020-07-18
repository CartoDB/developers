var config = require("../config");

var files = [
  {
    expand: true,
    cwd:
      '<%= config.app %><%= config["web-sdk"].path %>/<%= config["web-sdk"].data %>/',
    src: ["autodoc.json"],
    dest:
      '<%= config.app %><%= config["web-sdk"].path %>/<%= config["web-sdk"].data %>/',
  },
];

config["web-sdk"].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd:
      '<%= config.app %><%= config["web-sdk"].path %>/' +
      version +
      '/<%= config["web-sdk"].data %>/',
    src: ["autodoc.json"],
    dest:
      '<%= config.app %><%= config["web-sdk"].path %>/' +
      version +
      '/<%= config["web-sdk"].data %>/',
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [
      {
        pattern: /\\\\@/g,
        replacement: "@",
      },
    ],
  },
};
