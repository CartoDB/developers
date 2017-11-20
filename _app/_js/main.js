$(document).ready(function () {

	/* Offset to anchors */
	window.addEventListener("hashchange", function () {
    	$('.content').scrollTo(window.scrollX, window.scrollY - 70);
	});

	/* Offset to Fixed Navbar */
	window.addEventListener('scroll', function() {
		if (window.scrollY < 70 ) {
			$('.js-Header .js-Navbar--fixed').removeClass('Navbar--fixed is-active');
    	}
	});

	/* Init Example tabs */
    $("#example-tabs" ).tabs({
    	active: 0,
    	classes: {
    		"ui-tabs-active": "is-active"
    	}
    });

	/* Init clipboard to copy elements */
	var clip = new Clipboard('.clip');

});