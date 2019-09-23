module.exports = {
	command: "cd cartoframes-repo && pip install . && pip install -r requirements.txt && cd docs && sphinx-apidoc . . && make json && cd ../.."
}