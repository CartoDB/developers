module.exports = {
  files: [{
    expand: true,
    cwd: '<%= config.app %>/torque-js/_includes/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/torque-js/examples/maps'
  }]
}