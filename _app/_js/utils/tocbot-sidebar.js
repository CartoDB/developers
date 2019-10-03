$('h2, h3').each(function (index) {
  var $el = $(this);
  var text = $el.text().replace(/\s/g, '-');

  $el.attr('id', 'heading-' + text);
});

$('.class, .function, .exception, .attribute').each(function (index) {
  var $el = $(this);
  var id = $el.attr('id');

  if (id) {
    $el.attr('id', id.replace(/\./g, '-'));
  }

  $el.addClass('wrap-block wrap-block-collapsed reference-collapsed');
});

$('.class > dt, .function > dt, .exception > dt, .attribute > dt').each(function (index) {
  var $el = $(this);
  var $collapsedButton = $('<button class="close-btn js-collapse"></button>');
  var id = $el.attr('id');

  if (id) {
    $el.attr('id', id.replace(/\./g, '-'));
  }

  $el.addClass('reference-collapsed-title');
  $el.append($collapsedButton);
});

$('.class > dd, .function > dd, .exception > dd, .attribute > dd').each(function (index) {
  var $el = $(this);

  $el.addClass('reference-collapsed-info');
});

tocbot.init({
  tocSelector: '.js-sidebar-toc',
  contentSelector: '.js-reference-toc-content',
  headingSelector: 'h2, h3',
  hasInnerContainers: true,
  includeHtml: false
});