module.exports = {
	command: "cd cartoframes-repo && pip install . && sphinx-apidoc -o docs . && cd docs && make json && cd ../.."
}
