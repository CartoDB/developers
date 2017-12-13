/* TO BE REFACTORED USING BACKBONE in 
further development stage */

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
        window.scrollY > 0 ? $('.sidebar-nav').addClass('is-scrolled') :  $('.sidebar-nav').removeClass('is-scrolled')
		if (window.scrollY < 70 ) {
			$('.js-Header .js-Navbar--fixed').removeClass('Navbar--fixed is-active');
    	}
	});

	/* Init Example tabs */
    $('.js-exampletab').on('click', function(e) {
    	e.preventDefault();
    	var selectedId = $(this).attr('href').split('#')[1];
    	$('.example').removeClass('is-active');
        var mapIframe = $('.js-examples').find('[id="' + selectedId + '"] iframe');
        mapIframe.attr( 'src', mapIframe.data('src'))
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

   
   /* Init perfect scrollbar in sidebar */
	_.each($('.sidebar-nav'), function (el) {
	    Ps.initialize(el, {});
    });

    /* Feedback modal */
    $('.js-feedback').on('click', function(e) {
        e.preventDefault();
        $('.Feedback-lightbox').toggleClass("is-active");
        $('body').toggleClass("u-overflow");
        $('#feedback-form').attr("src", "https://docs.google.com/forms/d/e/1FAIpQLSdV0n71nLf4G1LmvP-r_xsodVu3Y-QQav02ODx93TUpfSG8NQ/viewform?embedded=true#start=embed")
    })

    $('.js-feedback-buttonClose').on('click', function(e) {
        $('.Feedback-lightbox').removeClass("is-active");
        $('body').removeClass("u-overflow");
    });

});