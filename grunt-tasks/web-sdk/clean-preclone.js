module.exports = {
  files: [
    {
      dot: true,
      src: [
        '<%= config.app %><%= config["web-sdk"].path %>/v*',
        '<%= config.app %><%= config["web-sdk"].path %><%= config["web-sdk"].data %>/sidebar_*.yml',
        '<%= config.app %><%= config["web-sdk"].path %>/_includes/*/imported_content',
        '<%= config.app %><%= config["web-sdk"].path %><%= config["web-sdk"].data %>/examples.json',
        '<%= config.app %><%= config["web-sdk"].path %>/examples/maps/',
        '<%= config.app %><%= config["web-sdk"].path %><%= config["web-sdk"].data %>/autodoc.json',
      ],
    },
  ],
};
