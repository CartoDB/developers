# Full Reference API

## Develop

### System requirements

Documentation of CARTO uses [Grunt](http://gruntjs.com/) tasks for development and is based on [Jekyll](https://jekyllrb.com/) static website generator.

You'll need :
* Ruby >= 2.1.0 [Ruby](https://www.ruby-lang.org/)
* Node.js >= 6.9.2 [Node.js](https://nodejs.org)
* Bundler [Bundler](http://bundler.io/)

#### OSX

1. Install [XCode Command Line Tools](https://developer.apple.com/xcode/downloads/)  

2. Install [Homebrew](http://brew.sh/)

	`ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)`

3. Install [nodejs.org](https://nodejs.org/) 6.9.x

	`brew install node`

4. Install [ruby-install](https://github.com/postmodern/ruby-install)

	`brew install ruby-install`


#### Linux

1. Install [ruby-install](https://github.com/postmodern/ruby-install)

```
wget -O ruby-install-0.6.1.tar.gz https://github.com/postmodern/ruby-install/archive/v0.6.1.tar.gz
tar -xzvf ruby-install-0.6.1.tar.gz
cd ruby-install-0.6.1/
sudo make install
```

#### Rest of the requirements install

These steps are common to any of the supported systems

1. Install [Ruby](https://www.ruby-lang.org/)

	`ruby-install ruby 2.3.0`

2. Install [bundler](http://bundler.io)

	`gem install bundler`
		


### How to install

Clone repository

```
git clone git@github.com:CartoDB/documentation.git
cd documentation
```

1. If you use [chruby](https://github.com/postmodern/chruby) or [rbenv](https://github.com/rbenv/rbenv) set Ruby version to 2.3.0. If you do, remember to go out of the directoy and change to it again so your ruby version manager reads correctly the new version

	`echo '2.3.0' > .ruby-version`
	
2. If you use [nvm](https://github.com/creationix/nvm) set your node version. If you do, remember to go out of the directoy and change to it again so nvm reads correctly the new version

  `echo '6.9.2' > .nvmrc`

3. Install [RubyGems](https://rubygems.org/) dependencies which include [Jekyll](http://jekyllrb.com/)

	`bundle install`
		
4. Install [npm](https://www.npmjs.org) dependencies

	`npm install`



## Retrieve code documentation

Although still as a project in progress, and thus not finished yet, we fetch code documentation from CARTO.js, and we want to do the same for the rest of the projects. You can fetch that documentation by executing the following command:

```
./node_modules/grunt-cli/bin/grunt doc
```

### Run locally

```
./node_modules/grunt-cli/bin/grunt serve
```

A tab in your browser will open, go to [http://localhost:9000/documentation/](http://localhost:9000/documentation), it will track changes to rebuild and reload your browser so you can see your modifications.
