/* Feedback modal */
$(document).ready(function () {
    $('.js-feedback').on('click', function (e) {
        e.preventDefault();
        $('.Feedback-lightbox').toggleClass("is-active");
        $('body').toggleClass("u-overflow");
    })

    $('.js-feedback-buttonClose').on('click', function (e) {
        $('.Feedback-lightbox').removeClass("is-active");
        $('body').removeClass("u-overflow");
    });
});