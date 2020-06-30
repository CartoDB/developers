var config = require("../config");

var files = [
  {
    expand: true,
    cwd: "cartovl-repo/docs/reference",
    src: "**/*.md",
    dest: "<%= config.app %>/web-sdk/_includes/reference/imported_content/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/docs/reference",
    src: "**/*.yaml",
    dest: "<%= config.app %>/web-sdk/reference/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/docs/support",
    src: "**/*.md",
    dest: "<%= config.app %>/web-sdk/_includes/support/imported_content/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/docs/images",
    src: "**/*.*",
    dest: "<%= config.app %>/web-sdk/img/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/examples",
    src: "*.json",
    dest: "<%= config.app %>/web-sdk/_data",
  },
  {
    expand: true,
    cwd: "cartovl-repo/examples",
    src: "*.css",
    dest: "<%= config.app %>/web-sdk/_includes/examples/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/examples",
    src: "**/*.svg",
    dest: "<%= config.app %>/web-sdk/_includes/examples/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/examples",
    src: "**/*.svg",
    dest: "<%= config.app %>/web-sdk/_includes/examples/",
  },
  {
    expand: true,
    cwd: "cartovl-repo/src/renderer/viz/svgs",
    src: "**/*.svg",
    dest: "<%= config.app %>/web-sdk/img/icons/",
  },
];

config["web-sdk"].releases.forEach(function (version) {
  files.push(
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/docs/reference",
      src: "**/*.md",
      dest:
        "<%= config.app %>/web-sdk/" +
        version +
        "/_includes/reference/imported_content/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/docs/reference",
      src: "**/*.yaml",
      dest: "<%= config.app %>/web-sdk/" + version + "/reference/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/docs/support",
      src: "**/*.md",
      dest:
        "<%= config.app %>/web-sdk/" +
        version +
        "/_includes/support/imported_content/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/docs/images",
      src: "**/*.*",
      dest: "<%= config.app %>/web-sdk/" + version + "/img/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/examples",
      src: "*.json",
      dest: "<%= config.app %>/web-sdk/" + version + "/_data",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/examples",
      src: "*.css",
      dest: "<%= config.app %>/web-sdk/" + version + "/_includes/examples/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/examples",
      src: "**/*.svg",
      dest: "<%= config.app %>/web-sdk/" + version + "/_includes/examples/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/examples",
      src: "**/*.svg",
      dest: "<%= config.app %>/web-sdk/" + version + "/_includes/examples/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/src/renderer/viz/svgs",
      src: "**/*.svg",
      dest: "<%= config.app %>/web-sdk/" + version + "/img/icons/",
    },
    {
      expand: true,
      cwd: "cartovl-repos/" + version + "/docs/guides",
      src: ["**/*.md", "!deprecated/*.md"],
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
