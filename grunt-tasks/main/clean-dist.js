module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.tmp %>',
            '.grunt/',
            '<%= config.dist %>/*',
            '!<%= config.dist %>/.git*'
            ]
        }
    ]
}