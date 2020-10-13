module.exports = {
  files: [
    {
      dot: true,
      src: [
        '<%= config.app %><%= config["deck-gl"].path %>/v*',
        '<%= config.app %><%= config["deck-gl"].path %><%= config["deck-gl"].data %>/sidebar_*.yml',
        '<%= config.app %><%= config["deck-gl"].path %>/_includes/*/imported_content',
        '<%= config.app %><%= config["deck-gl"].path %><%= config["deck-gl"].data %>/examples.json',
        '<%= config.app %><%= config["deck-gl"].path %>/examples/maps/'
      ]
    }
  ]
};
