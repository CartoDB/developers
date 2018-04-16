var PerfectScrollbarSettings = {
  selectors: [],

  psElements: [],

  init: function () {
    this.selectors.forEach(function (selector) {
      var element$ = $(selector);
      if (element$.length) {
        element$.perfectScrollbar();
        this.psElements.push(element$);
      }
    }.bind(this));
  }
};
