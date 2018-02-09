module.exports = {
    server: [
        'babel:dist',
        'sass:dist'
    ],
    dist: [
        'babel:dist',
        'sass:dist'
    ],
    watchTest: {
        tasks: [
            'watch:babel',
            'watch:babelTest'
        ],
        options: {
            logConcurrentOutput: true
        }
    }
}