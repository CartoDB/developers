var config = require("../config");

var files = [
  {
    expand: true,
    cwd: "<%= config.app %>/web-sdk/_includes/examples",
    src: "**/*.html",
    dest: "<%= config.app %>/web-sdk/examples/maps",
  },
  {
    expand: true,
    cwd: "<%= config.app %>/web-sdk/_includes/examples",
    src: "*.css",
    dest: "<%= config.app %>/web-sdk/examples/maps",
  },
  {
    expand: true,
    cwd: "<%= config.app %>/web-sdk/_includes/examples",
    src: "**/*.svg",
    dest: "<%= config.app %>/web-sdk/examples/maps",
  },
];

config["web-sdk"].releases.forEach(function (version) {
  files.push(
    {
      expand: true,
      cwd: "<%= config.app %>/web-sdk/" + version + "/_includes/examples",
      src: "**/*.html",
      dest: "<%= config.app %>/web-sdk/" + version + "/examples/maps",
    },
    {
      expand: true,
      cwd: "<%= config.app %>/web-sdk/" + version + "/_includes/examples",
      src: "*.css",
      dest: "<%= config.app %>/web-sdk/" + version + "/examples/maps",
    },
    {
      expand: true,
      cwd: "<%= config.app %>/web-sdk/" + version + "/_includes/examples",
      src: "**/*.svg",
      dest: "<%= config.app %>/web-sdk/" + version + "/examples/maps",
    }
  );
});

module.exports = {
  files: files,
};
