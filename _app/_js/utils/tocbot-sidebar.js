if ($('.dc-cartoframes.docs-reference').length) {
  $('.headerlink').each(function (index) {
    var $el = $(this);
    $el.text('');
  });

  $('h2, h3').each(function (index) {
    var $el = $(this);
    var text = $el.text().replace(/\s/g, '-').replace(/\//g, '-');

    $el.attr('id', 'heading-' + text + '¶');
  });

  $('.class, .function, .exception').each(function (index) {
    var $el = $(this);
    var $list = $el.children(0);
    var id = $list.attr('id');

    if (id) {
      var list = id.split('.');
      var text = list[list.length - 1];
      var $heading = $('<h5>' + text + '</h5>');
      $heading.attr('id',  id.replace(/\./g, '-'));
      $el.prepend($heading);
    }

    $el.addClass('wrap-block wrap-block-collapsed reference-collapsed');
  });

  $('.attribute, .method, .classmethod').each(function (index) {
    var $el = $(this);
    var $list = $el.children(0);
    var id = $list.attr('id');

    if (id) {
      var list = id.split('.');
      var text = list[list.length - 1];
      var $heading = $('<h5>' + text + '</h5>');
      $heading.attr('id',  id.replace(/\./g, '-'));
      $el.prepend($heading);
    }
  });

  $('.class > dt, .function > dt, .exception > dt').each(function (index) {
    var $el = $(this);
    var $collapsedButton = $('<button class="close-btn js-collapse"></button>');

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
    includeHtml: false,
    headingsOffset: 100,
    scrollSmoothOffset: -100
  });
}