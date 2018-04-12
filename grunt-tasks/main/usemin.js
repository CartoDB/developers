module.exports = {
    options: {
	    assetsDirs: [
	      '<%= config.dist %><%= config.baseurl %>',
	      '<%= config.dist %><%= config.baseurl %>/img',
	      '<%= config.dist %><%= config.baseurl %>/css',
	      '<%= config.dist %><%= config.baseurl %>/js'
	    ],
	    patterns: {
	        js: [
	            [/(js\/data\/.*?\.(?:json))/gm, 'Update the js to reference revved json']
	        ],
	        html: [
	            [/(img\/.*?\.(?:gif|jpeg|jpg|png|webp|svg|mp4|webm))/gm, 'Update the html to reference revved images'],
	            [/(css\/.*?\.css)/gm, 'Update the html to reference revved stylesheets'],
	            [/(js\/.*?\.js)/gm, 'Update the html to reference revved scripts']
	        ]
	    }
    },
    html: [
        '<%= config.dist %><%= config.baseurl %>/**/*.html',
		'<%= config.dist %><%= config.baseurl %>/feed.xml',
		'<%= config.dist %><%= config.baseurl %>/{,*/}/guides/{,*/}index.html'
    ],
    css: ['<%= config.dist %><%= config.baseurl %>/css/{,*/}*.css'],
    js: ['<%= config.dist %><%= config.baseurl %>/js/{,*/}*.js']
}