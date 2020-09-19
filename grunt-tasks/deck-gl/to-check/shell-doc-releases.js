module.exports = {
  command:
    'for version in $(ls ./deck-gl-repos);' +
    'do $(mkdir -p <%= config.app %><%= config["deck-gl"].path %>/${version}<%= config["deck-gl"].data %> && ./node_modules/.bin/documentation build deck-gl-repos/${version}/src/** -f json --shallow > <%= config.app %><%= config["deck-gl"].path %>/${version}<%= config["deck-gl"].data %>/autodoc.json);' +
    'done;'
};
