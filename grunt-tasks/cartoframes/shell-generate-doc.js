module.exports = {
  command: 'cd cartoframes-repo && pip install . && pip install -r requirements.txt && cd docs && make json && cd ../..;' +
		'for version in <%= config["cartoframes"].autodoc_releases %>;' +
    'do $(cd cartoframes-repos/${version} && pip install . && pip install -r requirements.txt && cd docs && make json && cd ../../..);' +
    'done;'
}
