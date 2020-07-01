var config = require("../config");

var files = [
  // reference
  {
    expand: true,
    cwd: "web-sdk-repo/docs/reference",
    src: "**/*.md",
    dest: "<%= config.app %>/web-sdk/_includes/reference/imported_content/",
  },
  {
    expand: true,
    cwd: "web-sdk-repo/docs/reference",
    src: "**/*.yaml",
    dest: "<%= config.app %>/web-sdk/reference/",
  },
  // support
  {
    expand: true,
    cwd: "web-sdk-repo/docs/support",
    src: "**/*.md",
    dest: "<%= config.app %>/web-sdk/_includes/support/imported_content/",
  },
  // media
  {
    expand: true,
    cwd: "web-sdk-repo/docs/media",
    src: "**/*.*",
    dest: "<%= config.app %>/web-sdk/img/",
  },
  // examples
  {
    expand: true,
    cwd: "web-sdk-repo/examples",
    src: "*.json",
    dest: "<%= config.app %>/web-sdk/_data",
  },
  {
    expand: true,
    cwd: "web-sdk-repo/examples",
    src: "*.css",
    dest: "<%= config.app %>/web-sdk/_includes/examples/",
  },
  {
    expand: true,
    cwd: "web-sdk-repo/examples",
    src: "**/*.svg",
    dest: "<%= config.app %>/web-sdk/_includes/examples/",
  }
];

config["web-sdk"].releases.forEach(function (version) {
  files.push(
    // reference
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/docs/reference",
      src: "**/*.md",
      dest:
        "<%= config.app %>/web-sdk/" +
        version +
        "/_includes/reference/imported_content/",
    },
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/docs/reference",
      src: "**/*.yaml",
      dest: "<%= config.app %>/web-sdk/" + version + "/reference/",
    },
    // support
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/docs/support",
      src: "**/*.md",
      dest:
        "<%= config.app %>/web-sdk/" +
        version +
        "/_includes/support/imported_content/",
    },
    // media
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/docs/media",
      src: "**/*.*",
      dest: "<%= config.app %>/web-sdk/" + version + "/img/",
    },
    // examples
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/examples",
      src: "*.json",
      dest: "<%= config.app %>/web-sdk/" + version + "/_data",
    },
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/examples",
      src: "*.css",
      dest: "<%= config.app %>/web-sdk/" + version + "/_includes/examples/",
    },
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/examples",
      src: "**/*.svg",
      dest: "<%= config.app %>/web-sdk/" + version + "/_includes/examples/",
    },
    // guides
    {
      expand: true,
      cwd: "web-sdk-repos/" + version + "/docs/guides",
      src: ["**/*.md"],
      dest:
        '<%= config.app %><%= config["web-sdk"].path %>/' +
        version +
        "/_includes/guides/imported_content/",
    }
  );
});

module.exports = {
  files: files,
};
