module.exports = {
    options: {
        dest: '<%= config.dist %>'
    },
    html: '<%= config.dist %><%= config.baseurl %>/index.html',
    guides: '<%= config.dist %><%= config.baseurl %>/{,*/}/guides/{,*/}index.html'
}