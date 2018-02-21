module.exports = {    
	files: [{
		expand: true,
		cwd: 'cartodb/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/reference/'
	},{
		expand: true,
		cwd: 'cartodb/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/auth-api/reference/'
    }]	
}