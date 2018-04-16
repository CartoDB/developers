var PerfectScrollbarSettings = {
  selectors: [],

  psElements: [],

  init: function () {
    this.selectors.forEach(function (selector) {
      var element$ = $(selector);
      if (element$.length) {
        element$.perfectScrollbar();
      }
    });
  }
};
