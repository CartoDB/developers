tocbot.init({
  // Where to render the table of contents.
  tocSelector: '.js-sidebar-toc',
  // Where to grab the headings to build the table of contents.
  contentSelector: '.js-reference-toc-content',
  // Which headings to grab inside of the contentSelector element.
  headingSelector: 'h2',
  // For headings inside relative or absolute positioned containers within content.
  hasInnerContainers: true
});