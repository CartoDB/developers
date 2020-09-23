module.exports = {
  files: [
    {
      dot: true,
      src: [
        '<%= config.app %><%= config["gmaps"].path %>/v*',
        '<%= config.app %><%= config["gmaps"].path %><%= config["gmaps"].data %>/sidebar_*.yml',
        '<%= config.app %><%= config["gmaps"].path %>/_includes/*/imported_content',
        '<%= config.app %><%= config["gmaps"].path %><%= config["gmaps"].data %>/examples.json',
        '<%= config.app %><%= config["gmaps"].path %>/examples/maps/'
      ]
    }
  ]
};
