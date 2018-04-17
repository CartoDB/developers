module.exports = {
	files: [{
            expand: true,
            cwd: '_app/on-premises-private/_includes/guides/imported_content',
            src: '**/*.md',
            dest: '_app/on-premises-private/_includes/guides/imported_content'
        }],
    options: {
        replacements: [{
            pattern: '![image](/_static/',
            replacement: '![image](../../../../img/'
        }]
    }
}