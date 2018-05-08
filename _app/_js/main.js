var Hangar = window.HangarAlpha.Components;
/* TO BE REFACTORED USING BACKBONE in
further development stage */

$(document).ready(function () {

    /* NAVBAR and SCROLL */
    if (window.scrollY < 70) {
        $('.js-stickyBar').addClass('fixed-zero');
        $('.js-tabs-lang').removeClass('is-fixed');
    } else if (window.scrollY > 320) {
        $('.js-stickyBar').removeClass('fixed-zero');
        $('.js-tabs-lang').addClass('is-fixed');
    }

    if (window.location.hash && ($(window.location.hash).offset() != undefined)) {
        var offsetX = $(window.location.hash).offset().top
        var offsetY = $(window.location.hash).offset().left
        window.scrollTo(offsetX, offsetY - 160)
    }

    /* Offset to Fixed Navbar */
    window.addEventListener('scroll', function () {
        window.scrollY > 250 ? $('.sidebar-nav').addClass('is-scrolled') : $('.sidebar-nav').removeClass('is-scrolled')
        if (window.scrollY < 250) {
            $('.js-stickyBar').addClass('fixed-zero');
            $('.js-tabs-lang').removeClass('is-fixed')
        } else if (window.scrollY > 320) {
            $('.js-stickyBar').removeClass('fixed-zero');
            $('.js-tabs-lang').addClass('is-fixed');
        }

    });

    /* CARTO JS */
    $('.js-collapse').on('click', function () {
        $(this).closest('.wrap-block').toggleClass('is-active');
    });

    $('a[href^="#"]').on("click", function (event) {
        event.preventDefault();
        var hash = this.hash;
        if ($(hash)) {
            window.scrollTo({
                top: $(hash).offset().top - 150,
            });
            //If link has a collapsed block to be opened
            $(".wrap-block").removeClass("is-active");
            $(hash).closest('.wrap-block').addClass("is-active")
        }
        history.replaceState(null, null, hash);
        return false;
    });

    $(window).on("load", function () {
        if (window.location.hash) {
            window.scrollTo(window.scrollX, window.scrollY - 150);
        }
    });

    /* EXAMPLES */
    if ($('.docs-examples').length) {

        /* Use location hash to show example tab (first by default) and show note */
        if (window.location.hash) {
            if ($(location.hash).length > 0) {
                $(location.hash).addClass('is-active');
                ///Lazy load for maps
                var dataSrc = $(location.hash + ' iframe').data('src');
                $(location.hash + ' iframe').attr('src', dataSrc);
            } else {
                $('.example-missing-note').addClass('is-active');
            }

        } else {
            $('.is-first').addClass('is-active');
            //Lazy load for maps
            var dataSrc = $('.is-first iframe').data('src');
            $('.is-first iframe').attr('src', dataSrc);
        }
    }

    /* REFERENCE PAGE */
    /* Clipboard: Init clipboard to copy elements */
    var clip = new Clipboard('.clip');

    /* Move code blocks to console column */
    if ($('.docs-reference').length) {
        var strongTips = $('strong');
        _.each(strongTips, function (element) {
            if ($(element).text() == 'Example:') {
                var codeBlock = $(element).parent().next('.highlighter-rouge');
                $(element).parent().parent().next('.js-imported-code').append(codeBlock)
                $(element).remove();
            }
        });
    } 

    /* OTHERS */
    //Init Hangar Alpha dropdowns
    _.each($('.js-Dropdown'), function (el) {
        new Hangar.Dropdown({
            el: $(el)
        });
    });

    //Init Hangar Alpha Fixed Navbar
    new Hangar.NavbarFixed({
        el: $('.js-stickyBar')[0],
        $header: $('.js-Header')[0]
    })

    // All images with an "alt" attribute should have a caption
    document.querySelectorAll('.content-guide img').forEach(function(image) {
        if (image.alt) {
            var captionElement = document.createElement('figcaption');
            captionElement.innerText = image.alt;
            image.parentElement.appendChild(captionElement);
        }
    });
});
