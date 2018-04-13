var isGuide = document.getElementsByClassName('docs-guide').length > 0;
var isSupport = document.getElementsByClassName('docs-support').length > 0;
var isRefference = document.getElementsByClassName('docs-reference').length > 0;

var tocbotSettings = {};

if (isRefference) {
  tocbotSettings = {
    tocSelector: '.js-sidebar-inner',
    contentSelector: '.docs-reference-content',
    headingSelector: 'h1, h2',
    fixedSidebarOffset: 200,
    positionFixedSelector: '.js-sidebar-inner',
    positionFixedClass: 'fixed-top',
    collapseDepth: 1,
    extraListClasses: 'sidebar-list',
    onClick: false
  };
} else {
  tocbotSettings = {
    tocSelector: '.js-sidebar-inner',
    contentSelector: '.content-guide',
    headingSelector: 'h1, h2, h3, h4',
    fixedSidebarOffset: 200,
    extraListClasses: 'sidebar-list',
    positionFixedSelector: '.js-sidebar-inner',
    positionFixedClass: 'fixed-top'
  };
}

tocbot.init(tocbotSettings);

if (isRefference) {
  _changeGeneratedMethodNames();
}

function _changeGeneratedMethodNames () {
  var LIST_ITEM_CLASS = 'toc-list-item';
  var listItems = document.getElementsByClassName(LIST_ITEM_CLASS);
  var index = 0;
  for (index; index < listItems.length; index++) {
    var item = listItems[index];
    var itemLink = item.childNodes[0];
    var itemLinkTextSplitted = itemLink.innerText.split('.');

    itemLink.innerText = itemLinkTextSplitted[itemLinkTextSplitted.length - 1];
  }
}
