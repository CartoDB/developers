$(document).ready(function () {

	if (window.location.hash && ($(window.location.hash).offset() != undefined)) {
		var offsetX = $(window.location.hash).offset().top
		var offsetY = $(window.location.hash).offset().left
		window.scrollTo(offsetX, offsetY - 80)
	}


	/* Offset to anchors */
	window.addEventListener("hashchange", function () {
    	window.scrollTo(window.scrollX, window.scrollY - 80);
	});

	/* Offset to Fixed Navbar */
	window.addEventListener('scroll', function() {
        console.log('scroll', window.scrollY)
        window.scrollY > 0 ? $('.sidebar-nav').addClass('is-scrolled') :  $('.sidebar-nav').removeClass('is-scrolled')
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

    $('.js-exampletab').on('click', function(e) {
    	e.preventDefault();
    	var selectedId = $(this).attr('href').split('#')[1];
    	$('.example').removeClass('is-active');
    	$('.js-examples').find('[id="' + selectedId + '"]').addClass('is-active')
    })
    



    $(".maptabs" ).tabs({
    	active: 0,
    	classes: {
    		"ui-tabs-active": "is-active"
    	}
    });

	/* Init clipboard to copy elements */
	var clip = new Clipboard('.clip');

	_.each($('.highlight pre'), function (el) {
	    Ps.initialize(el, {});
    });


	_.each($('.sidebar-nav'), function (el) {
	    Ps.initialize(el, {});
    });


});