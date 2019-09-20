module.exports = {
	command: "cd cartoframes-repo && pip install . && pip install -r requirements.txt && sphinx-apidoc -o docs . && cd docs && make json && cd ../.."
}
