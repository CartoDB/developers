var Hangar = window.HangarAlpha.Components;
/* TO BE REFACTORED USING BACKBONE in
further development stage */

$(document).ready(function () {

    /* NAVBAR and SCROLL */
    if (window.scrollY < 70) {
        $('.js-stickyBar').addClass('fixed-zero');
    } else if (window.scrollY > 320) {
        $('.js-stickyBar').removeClass('fixed-zero');
    }

    if (window.location.hash && ($(window.location.hash).offset() != undefined)) {
        var offsetX = $(window.location.hash).offset().top
        var offsetY = $(window.location.hash).offset().left
        window.scrollTo(offsetX, offsetY - 80)
    }

    /* Offset to Fixed Navbar */
    window.addEventListener('scroll', function () {
        window.scrollY > 250 ? $('.sidebar-nav').addClass('is-scrolled') : $('.sidebar-nav').removeClass('is-scrolled')
        if (window.scrollY < 250) {
            $('.js-stickyBar').addClass('fixed-zero');
        } else if (window.scrollY > 320) {
            $('.js-stickyBar').removeClass('fixed-zero');
        }
    });

    $('a[href^="#"]').on("click", function (event) {
        event.preventDefault();
        var hash = this.hash;
        if ($(hash)) {
            window.scrollTo({
                top: $(hash).offset().top - 80,
            });
        }
        history.replaceState(null, null, hash);
        return false;
    });

    $(window).on("load", function () {
        if (window.location.hash) {
            window.scrollTo(window.scrollX, window.scrollY - 80);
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

        /* Click on example tabs */
        $('.js-exampletab').on('click', function (e) {
            e.preventDefault();
            var selectedId = $(this).attr('href').split('#')[1];
            $('.example').removeClass('is-active');
            $('.js-examples').find('[id="' + selectedId + '"]').addClass('is-active')
            $('.example-missing-note').removeClass('is-active');
            window.location.hash = '#' + selectedId;

            //Lazy load for maps
            var dataSrc = $('.js-examples').find('[id="' + selectedId + '"] iframe').data('src');
            $('.js-examples').find('[id="' + selectedId + '"] iframe').attr('src', dataSrc);
            appendUIBox();

        })
        /* Click on map type  tabs */
        $(".maptabs").tabs({
            active: 0,
            classes: {
                "ui-tabs-active": "is-active"
            },
            beforeLoad: function (e, ui) {
                e.preventDefault();
                $(ui.panel).parent().append($(ui.tab.parent()))
            },
            activate: function (event, ui) {
                //Lazy load for maps
                appendUIBox();
                var dataSrc = $('.js-examples').find('[id="' + ui.newPanel.selector.split('#')[1] + '"] iframe').data('src');
                $('.js-examples').find('[id="' + ui.newPanel.selector.split('#')[1] + '"] iframe').attr('src', dataSrc);

            }
        });

        //Inject info and buttons in examples legend 

        function appendUIBox() {
            if ($('.example.is-active .js-maptab.is-active a').length > 0) {
                // If tabs
                var activeId = $('.example.is-active .js-maptab.is-active a').attr('href').split('#')[1];
            } else {
                // If no tabs
                var activeId = $('.example.is-active .js-examples').attr('id')
            }
            var activeiFrame = $('#' + activeId + '-iframe')

            var refreshIntervalId = setInterval(function () {
                if (activeiFrame.contents().find('.js-source-link').length == 1) {
                    // Si tiene botón
                    var boton = activeiFrame.contents().find('.js-source-link')
                    var contenido = activeiFrame.next('.js-buttons-template')
                    boton.wrap(contenido)
                    // Su tiene tabs
                    if ($('.example.is-active .maptabs').length > 0) {
                        var tabs = $('.example.is-active .maptabs');
                        var footer = activeiFrame.contents().find('.js-footer');
                        footer.append(tabs);
                    }

                    clearInterval(refreshIntervalId);
                }

            }, 500)
        }

        appendUIBox();

    }

    $(".js-tabs-mobilesdk").tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        }
    });
    $(".js-tabs-overviewExamples").tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        }
    });

    /* REFERENCE PAGE */
    /* Clipboard: Init clipboard to copy elements */
    var clip = new Clipboard('.clip');

    /* Feedback modal */
    $('.js-feedback').on('click', function (e) {
        e.preventDefault();
        $('.Feedback-lightbox').toggleClass("is-active");
        $('body').toggleClass("u-overflow");
    })

    $('.js-feedback-buttonClose').on('click', function (e) {
        $('.Feedback-lightbox').removeClass("is-active");
        $('body').removeClass("u-overflow");
    });

    /* COLLAPSED BLOCKS IN REFERENCE */
    $('.js-collapse').on('click', function () {
        // $(this).closest('.reference-collapsed').toggleClass('is-active');
        $(this).closest('.wrap-block').toggleClass('is-active');
    });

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

    /* SEARCH */
    //Search navbar
    function displaySearchModal() {
        $(".search-modal").addClass("show");
        $("body").addClass("u-noscroll");
    }

    function hideSearchModal() {
        $(".search-modal").removeClass("show");
        $("body").removeClass("u-noscroll");
    }

    function focusSearchForm() {
        $(".search-modal input[autofocus]").focus()
    }

    $('.js-display-search').on('click', function () {
        displaySearchModal();
        focusSearchForm();
    });

    $(".js-hide-search").on('click', function () {
        hideSearchModal();
    })

    $(document).keyup(function (e) {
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
    function getChumarros(h3) {
        var chumarros = [];
        var element = h3.nextElementSibling;
        while (element && element.tagName !== 'H3') {
            chumarros.push(element);
            element = element.nextElementSibling;
        }
        return chumarros;
    }

    function generateCollapsableThing(text, chumarros) {
        return `
            <h4 id="${text}" class="reference-collapsed" style="padding:12px">${text}</h4>
            <div class="content-reference" style="border: 1px solid red; width:100%">
                ${chumarros.map(e => e.outerHTML).join('\n')}
            </div>
        `;
    }

    function generateElement(text, chumarros){
        var wrapper = document.createElement('div');
        wrapper.style.background = '#F9F9F9';
        wrapper.style.width = '100%';  
        wrapper.style.overflow = 'hidden';
        wrapper.style.marginBottom= '12px';

        var title = document.createElement('h4');
        title.id = text;
        title.classList.add('reference-collapsed');
        title.style.padding = '12px';
        title.style.margin = '0';
        title.style.cursor = 'pointer';
        title.innerText = text;
        title.style.fontSize = '15px';
        

        var content = document.createElement('div');
        content.classList.add('content-reference');
        content.classList.add('wrapped');
        content.style.width = '100%';
        content.style.height = '0';
        
        content.style.borderTop = '1px solid #EEEEEE';

        content.innerHTML = chumarros.map(e => e.outerHTML).join('\n');

        title.onclick = function(){
            $(content).toggleClass('wrapped');
        }

        wrapper.appendChild(title);
        wrapper.appendChild(content);
        
        return wrapper;
    }

    /* DATA OBSERVATORY */
    var h3Element = document.querySelectorAll('.js-data-observatory .content-guide h3')
        .forEach(element => {
            var chumarros = getChumarros(element);
            chumarros.forEach(element => element.remove());
            var newElement = generateElement(element.innerText, chumarros);
            $(element).replaceWith(newElement);
        });

});


// All images with an "alt" attribute should have a caption
document.querySelectorAll('.content-guide img').forEach(image => {
    if (image.alt) {
        var captionElement = document.createElement('figcaption');
        captionElement.innerText = 'Figure: ' + image.alt;
        captionElement.style.textAlign = 'center';
        image.parentElement.appendChild(captionElement);
    }
});