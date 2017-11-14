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
1. Install [Homebrew](http://brew.sh/)  
  * `ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)"`
1. Install [nodejs.org](https://nodejs.org/) 0.10.x  
  * `brew install node`
1. Install [ruby-install](https://github.com/postmodern/ruby-install)  
  * `brew install ruby-install`
1. Install [Ruby](https://www.ruby-lang.org/)  
  * `ruby-install ruby 2.3.0`
1. Install [bundler](http://bundler.io)
  * `gem install bundler`
1. Set Ruby version to 2.3.0  
  * `echo '2.3.0' > .ruby-version`
1. Install [RubyGems](https://rubygems.org/) dependencies which include [Jekyll](http://jekyllrb.com/)(http://jekyllrb.com/)
  * `bundle install`
1. Install the [Grunt CLI](http://gruntjs.com/)  
  * `npm install -g grunt-cli`
1. Install [npm](https://www.npmjs.org) dependencies  
  * `npm install`


## Retrieve documentation

Since the documentation for every component of CARTO is distributed among each repository we need to pull them first before building the actual site. You can do this executing the following script:

```
./docs_build.sh
```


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

