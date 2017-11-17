$(document).ready(function () {

	window.addEventListener("hashchange", function () {
    	window.scrollTo(window.scrollX, window.scrollY - 80);
	});


	window.addEventListener('scroll', function() {
		if (window.scrollY < 70 ) {
			$('.js-Header .js-Navbar--fixed').removeClass(' Navbar--fixed is-active');
    	}
	});

	var clip = new Clipboard('.clip');

});