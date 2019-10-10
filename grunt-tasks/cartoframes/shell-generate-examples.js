module.exports = {
	command: "cd cartoframes-repo && jupyter nbconvert --output-dir='examples/html' --to html --template basic examples/**/*.ipynb && cd .."
}