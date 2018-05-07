$(document).ready(function () {
    /* COLLAPSED BLOCKS IN REFERENCE */

    /* CARTO JS */
    $('.js-collapse').on('click', function () {
        // $(this).closest('.reference-collapsed').toggleClass('is-active');
        $(this).closest('.wrap-block').toggleClass('is-active');
    });

    /* DATA OBSERVATORY */
    function getElements(h3) {
        var elements = [];
        var element = h3.nextElementSibling;
        while (element && element.tagName !== 'H3') {
            elements.push(element);
            element = element.nextElementSibling;
        }
        return elements;
    }

    function generateElement(text, elements) {
        var wrapper = document.createElement('div');
        wrapper.style.background = '#F9F9F9';
        wrapper.style.width = '100%';
        wrapper.style.overflow = 'hidden';
        wrapper.style.marginBottom = '12px';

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

        content.style.borderTop = '1px solid #EEEEEE';

        content.innerHTML = elements.map(function (e) {
            return e.outerHTML;
        }).join('\n');

        title.onclick = function () {
            $(content).toggleClass('wrapped');
        }

        wrapper.appendChild(title);
        wrapper.appendChild(content);

        return wrapper;
    }

    var h3Element = document.querySelectorAll('.js-data-observatory .content-guide h3')
        .forEach(function (element) {
            var elements = getElements(element);
            elements.forEach(function (element) {
                element.remove();
            });
            var newElement = generateElement(element.innerText, elements);
            $(element).replaceWith(newElement);
        });
});