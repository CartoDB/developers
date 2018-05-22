$(document).ready(function () {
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
                    e.stopPropagation();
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
    
                        $('#control').remove();
    
                        clearInterval(refreshIntervalId);
                    }
    
                }, 500)
            }
    
            appendUIBox();
    
        }

        $(".panel-left").resizable({
            handles: "e",
        });
    

});