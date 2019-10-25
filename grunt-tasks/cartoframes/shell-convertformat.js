module.exports = {
  command: 'bundle exec ruby _app/_sphinx/generate_sphinx_reference.rb cartoframes cartoframes-repo/docs/build/json reference cartoframes;' +
		'for version in <%= config["cartoframes"].autodoc_releases %>;' +
    'do $(bundle exec ruby _app/_sphinx/generate_sphinx_reference.rb cartoframes cartoframes-repos/${version}/docs/build/json reference cartoframes);' +
    'done;'
}
