/* EXAMPLES */
$(document).ready(function () {
    if ($('.docs-examples').length) {
        /* Click on example tabs */
        $('.js-exampletab').on('click', function (e) {
            e.preventDefault();
            var selectedId = $(this).attr('href').split('#')[1];
            $('.example').removeClass('is-active');
            loadExternalExamples(selectedId);
            $('.js-examples').find('[id="' + selectedId + '"]').addClass('is-active')
            $('.example-missing-note').removeClass('is-active');
            window.location.hash = '#' + selectedId;

            lazyLoadExamples(selectedId);
            appendUIBox();
        })

        $('.js-selectExampleTab').on('change', function (e) {
            e.preventDefault();
            var selectedId = this.value.split('#')[1];
            $('.example').removeClass('is-active');
            $('.js-examples').find('[id="' + selectedId + '"]').addClass('is-active')
            $('.example-missing-note').removeClass('is-active');
            window.location.hash = '#' + selectedId;

            lazyLoadExamples(selectedId);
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

    /* REFERENCE CARTO VL LANGUAGE TABS */
    $('.js-tabs-lang li').on('click', function(){
        $('.js-tabs-lang li').removeClass('is-active');
        $(this).addClass('is-active');
        id = $(this).attr('id')
        $('.js-tab-example').removeClass('is-active');
        $('.js-tab-example.' + id).addClass('is-active');
    });

    /* GUIDES MOBILE SDK LANGUAGE TABS */
    $(".js-tabs-mobilesdk").tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        }
    });

    /* OVERVIEW TABS */
    $(".js-tabs-overviewExamples").tabs({
        active: 0,
        classes: {
            "ui-tabs-active": "is-active"
        }
    });
});

function loadExternalExamples(selectedId) {
    var elem = $('.js-examples').find('[id="' + selectedId + '"] .js-load-external-sample');
    var url = elem.data("src");
    if (url)
        elem.load(url);
}

function lazyLoadExamples(selectedId) {
    var $iframes = $('.js-examples').find('[id="' + selectedId + '"] iframe');

    $iframes.each(function () {
        var $iframe = $(this);
        lazyLoadExample($iframe);
    });
}

function lazyLoadExample($iframe) {
    var dataSrc = $iframe.data('src');

    if (!dataSrc) {
        var dataSrcDoc = $iframe.data('srcdoc');
        $iframe.attr('srcdoc', dataSrcDoc);
    } else {
        $iframe.attr('src', dataSrc);
    }
}