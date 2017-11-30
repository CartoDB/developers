# Full Reference API

## Develop

### How to install

Clone repository

```
git clone git@github.com:CartoDB/full-api-reference.git
cd full-api-reference
```


Full API Reference of CARTO uses [Grunt](http://gruntjs.com/) tasks for development. You'll need Ruby and a Node.js version `>= 0.10.0` installed, as well as [Bundler](http://bundler.io/).


* [Ruby](https://www.ruby-lang.org/)
* [Node.js](https://nodejs.org)
* [Grunt](http://gruntjs.com/)


1. Install [XCode Command Line Tools](https://developer.apple.com/xcode/downloads/)  

2. Install [Homebrew](http://brew.sh/)

	```ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)"```

3. Install [nodejs.org](https://nodejs.org/) 0.10.x

		```brew install node```

4. Install [ruby-install](https://github.com/postmodern/ruby-install)

		```brew install ruby-install```

5. Install [Ruby](https://www.ruby-lang.org/)

		```ruby-install ruby 2.3.0```

6. Install [bundler](http://bundler.io)

		```gem install bundler```
		
7. Set Ruby version to 2.3.0

		```echo '2.3.0' > .ruby-version```
		
8. Install [RubyGems](https://rubygems.org/) dependencies which include [Jekyll](http://jekyllrb.com/)

		```bundle install```
		
9. Install the [Grunt CLI](http://gruntjs.com/)

		```npm install -g grunt-cli```
		
10. Install the [Documentation Generator](https://github.com/documentationjs/documentation/blob/master/docs/GETTING_STARTED.md)

		```npm install -g documentation```

11. Install [npm](https://www.npmjs.org) dependencies

		```npm install```


## Retrieve code documentation

Although still as a project in progress, and thus not finished yet, we fetch code documentation from CARTO.js, and we want to do the same for the rest of the projects. You can fetch that documentation by executing the following command:

```
grunt doc
```

### Run locally

```
grunt serve
```

A tab in your browser will open, go to [http://localhost:9000/full-reference-api/](http://localhost:9000/full-reference-api), it will track changes to rebuild and reload your browser so you can see your modifications.