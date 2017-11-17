window.addEventListener("hashchange", function () {
    window.scrollTo(window.scrollX, window.scrollY - 70);
});


window.addEventListener('scroll', function() {
	if (window.scrollY < 70 ) {
		$('.js-Header .js-Navbar--fixed').removeClass(' Navbar--fixed is-active');
    }
});

$(document).ready(function () {
	var clip = new Clipboard('.clip');
});