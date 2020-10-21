var Hangar = window.HangarAlpha.Components;
/* TO BE REFACTORED USING BACKBONE in
further development stage */

$(document).ready(function () {
    
    $(window).on("load", function () {
        if (window.location.hash) {
            window.scrollTo(window.scrollX, window.scrollY - 150);
        }
        setFixedElements();
    });

    function setFixedElements() {
        if (window.scrollY < 250) {
            $('.js-tabs-lang').removeClass('is-fixed')
        } else if (window.scrollY > 320) {
            $('.js-tabs-lang').addClass('is-fixed');
        }
    }

    /* Offset to Fixed Navbar */
    window.addEventListener('scroll', function () {
        window.scrollY > 250 ? $('.sidebar-nav').addClass('is-scrolled') : $('.sidebar-nav').removeClass('is-scrolled')
        setFixedElements();
    });

    /* CARTO JS */
    $('.js-collapse').on('click', function () {
        $(this).closest('.wrap-block').toggleClass('is-active');
    });

    /* Mobile menu */
    $('.js-Navbar-button').on('click', function () {
        $('.mobile-menu').toggleClass('is-active');
        $('body').toggleClass('u-overflow');
        $(this).toggleClass('open');
    });

    $('a[href^="#"]').on("click", function (event) {
        event.preventDefault();
        var hash = this.hash.replace(/\./g, '-');

        if ($(hash)) {
            if ($(hash).offset()) {
                window.scrollTo({
                    top: $(hash).offset().top - 150,
                });
            }
            //If link has a collapsed block to be opened
            $(".wrap-block").removeClass("is-active");
            $(hash).closest('.wrap-block').addClass("is-active")
        }

        history.replaceState(null, null, hash);
        return false;
    });



    /* EXAMPLES */
    if ($('.docs-examples').length) {

        /* Use location hash to show example tab (first by default) and show note */
        if (window.location.hash) {
            if ($(location.hash).length > 0) {
                $(location.hash).addClass('is-active');
                loadExternalExamples(location.hash.split('#')[1]);
                ///Lazy load for maps
                var $iframes = $(location.hash + ' iframe');
                $iframes.each(function (iframe) {
                    var $iframe = $(this);
                    lazyLoadExample($iframe);
                });
            } else {
                $('.example-missing-note').addClass('is-active');
            }
        } else {
            $('.is-first').addClass('is-active');
            
            //Lazy load for maps
            var $iframes = $('.is-first iframe');
            $iframes.each(function (iframe) {
                var $iframe = $(this);
                lazyLoadExample($iframe);
            });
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

    //Init Hangar user information
    var hangarUser = new Hangar.User();

    //Init Hangar Alpha Fixed Navbar
    new Hangar.NavbarFixed({
        el: $('.js-stickyBar')[0],
        $header: $('.js-Header')[0],
        after: true
    })

    /* VERSION selector in header */
    $(function(){
        $('#version_selector').on('change', function () {
            var url = $(this).val(); // get selected value
            if (url) { // require a URL
                window.location = url; // redirect
            }
            return false;
        });
    });

    // All images with an "alt" attribute should have a caption
    document.querySelectorAll('.content-guide img').forEach(function(image) {
        if (image.alt) {
            var captionElement = document.createElement('figcaption');
            captionElement.innerText = image.alt;
            image.parentElement.appendChild(captionElement);
        }
    });
});

function lazyLoadExample($iframe) {
    var dataSrc = $iframe.data('src');

    if (!dataSrc) {
        var dataSrcDoc = $iframe.data('srcdoc');
        $iframe.attr('srcdoc', dataSrcDoc);
    } else {
        $iframe.attr('src', dataSrc);
    }
}