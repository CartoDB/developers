var Hangar = window.HangarAlpha.Components;
/* TO BE REFACTORED USING BACKBONE in
further development stage */

$(document).ready(function () {

/* NAVBAR and SCROLL */
    if (window.scrollY < 70 ) {
        $('.js-stickyBar').addClass('fixed-zero');
    } else if (window.scrollY > 320) {
        $('.js-stickyBar').removeClass('fixed-zero');
    }

    if (window.location.hash && ($(window.location.hash).offset() != undefined)) {
        var offsetX = $(window.location.hash).offset().top
        var offsetY = $(window.location.hash).offset().left
        window.scrollTo(offsetX, offsetY - 80)
    }

    /* Offset to anchors */
    // window.addEventListener("hashchange", function () {
    //     window.scrollTo(window.scrollX, window.scrollY - 80);
    // });

    /* Offset to Fixed Navbar */
    window.addEventListener('scroll', function() {
        window.scrollY > 250 ? $('.sidebar-nav').addClass('is-scrolled') :  $('.sidebar-nav').removeClass('is-scrolled')
        if (window.scrollY < 250 ) {
            $('.js-stickyBar').addClass('fixed-zero');
        } else if (window.scrollY > 320) {
            $('.js-stickyBar').removeClass('fixed-zero');
        }
    });

    // $('a[href^="#"]').click(function(event){
     $('a[href^="#"]').on( "click", function( event ) {
        event.preventDefault();
        console.log(event)
        var hash = this.hash;
        if($(hash)){
            console.log("THERE IS HASSSHHH");
            window.scrollTo({
                top: $(hash).offset().top - 80,
                behavior: "smooth"
            });
        }
        history.replaceState(null, null, hash);
        return false;
    });

/* EXAMPLES */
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

    /* Click on example tabs */
    $('.js-exampletab').on('click', function(e) {
        e.preventDefault();
        var selectedId = $(this).attr('href').split('#')[1];
        $('.example').removeClass('is-active');
        $('.js-examples').find('[id="' + selectedId + '"]').addClass('is-active')
        $('.example-missing-note').removeClass('is-active');
        window.location.hash = '#' + selectedId;

        //Lazy load for maps
        var dataSrc = $('.js-examples').find('[id="' + selectedId + '"] iframe').data('src');
        $('.js-examples').find('[id="' + selectedId + '"] iframe').attr('src', dataSrc);
    })
    /* Click on map type  tabs */
    $(".maptabs" ).tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        },
        activate: function(event, ui) {
            //Lazy load for maps
            var dataSrc = $('.js-examples').find('[id="' +  ui.newPanel.selector.split('#')[1] + '"] iframe').data('src');
            $('.js-examples').find('[id="' +  ui.newPanel.selector.split('#')[1] + '"] iframe').attr('src', dataSrc);
        }
    });

    $(".js-tabs-mobilesdk" ).tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        }
    });
    $(".js-tabs-overviewExamples" ).tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        }
    });

/* REFERENCE PAGE */
    /* Clipboard: Init clipboard to copy elements */
    var clip = new Clipboard('.clip');

    /* Feedback modal */
    $('.js-feedback').on('click', function(e) {
        e.preventDefault();
        $('.Feedback-lightbox').toggleClass("is-active");
        $('body').toggleClass("u-overflow");
    })

    $('.js-feedback-buttonClose').on('click', function(e) {
        $('.Feedback-lightbox').removeClass("is-active");
        $('body').removeClass("u-overflow");
    });

    /* COLLAPSED BLOCKS IN REFERENCE */
    $('.js-collapse').on('click', function() {
        // $(this).closest('.reference-collapsed').toggleClass('is-active');
        $(this).closest('.wrap-block').toggleClass('is-active');
    });

    /* Move code blocks to console column */
    var strongTips = $('strong');
    _.each(strongTips, function(element) {
        if($(element).text() == 'Example:') {
            var codeBlock = $(element).parent().next('.highlighter-rouge');
            $(element).parent().parent().next('.js-imported-code').append(codeBlock)
            $(element).remove();
        }
    });

/* SEARCH */
    //Search navbar
    function displaySearchModal(){
        $(".search-modal").addClass("show");
        $("body").addClass("u-noscroll");
    }

    function hideSearchModal(){
        $(".search-modal").removeClass("show");
        $("body").removeClass("u-noscroll");
    }

    function focusSearchForm(){
        $(".search-modal input[autofocus]").focus()
    }

    $('.js-display-search').on('click', function(){
        displaySearchModal();
        focusSearchForm();
    });

    $(".js-hide-search").on('click', function(){
        hideSearchModal();
    })

    $(document).keyup(function(e) {
        if (e.keyCode == 27) {
            hideSearchModal();
       }
   });
    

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


});