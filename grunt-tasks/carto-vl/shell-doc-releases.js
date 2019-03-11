module.exports = {
  command: 'for version in $(ls ./cartovl-repos);' +
    'do $(mkdir -p <%= config.app %><%= config["carto-vl"].path %>/${version}<%= config["carto-vl"].data %> && ./node_modules/.bin/documentation build cartovl-repos/${version}/src/** -f json --shallow > <%= config.app %><%= config["carto-vl"].path %>/${version}<%= config["carto-vl"].data %>/autodoc.json);' +
    'done;'
}