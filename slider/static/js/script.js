$(document).ready(function(){

    $('.desktop-version .slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.desktop-version .slider-nav',
        adaptiveHeight: false,
        prevArrow: '<button type="button" class="slick-prev">❮</button>',
        nextArrow: '<button type="button" class="slick-next">❯</button>'
    });

    $('.desktop-version .slider-nav').slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        asNavFor: '.desktop-version .slider-for',
        dots: false,
        arrows: true,
        centerMode: false,
        focusOnSelect: true,
        prevArrow: '<button type="button" class="slick-prev">❮</button>',
        nextArrow: '<button type="button" class="slick-next">❯</button>',
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                }
            }
        ]
    });


    $('.mobile-version .slider-for-mobile').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.mobile-version .slider-nav-mobile',
        adaptiveHeight: false,
        prevArrow: '<button type="button" class="slick-prev">❮</button>',
        nextArrow: '<button type="button" class="slick-next">❯</button>'
    });

    $('.mobile-version .slider-nav-mobile').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        asNavFor: '.mobile-version .slider-for-mobile',
        dots: false,
        arrows: true,
        focusOnSelect: true,
        prevArrow: '<button type="button" class="slick-prev">❮</button>',
        nextArrow: '<button type="button" class="slick-next">❯</button>'
    });


    function openFullscreenGallery(currentIndex) {

        $('.modal-slider').empty();


        $('.desktop-version .slider-for .slide-image').each(function() {
            var imgSrc = $(this).attr('src');
            var imgAlt = $(this).attr('alt');
            $('.modal-slider').append(`
                <div>
                    <img src="${imgSrc}" alt="${imgAlt}" class="img-fluid">
                </div>
            `);
        });


        if ($('.modal-slider').hasClass('slick-initialized')) {
            $('.modal-slider').slick('unslick');
        }

        $('.modal-slider').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: true,
            fade: true,
            adaptiveHeight: true,
            initialSlide: currentIndex,
            prevArrow: '<button type="button" class="slick-prev">❮</button>',
            nextArrow: '<button type="button" class="slick-next">❯</button>'
        });


        var myModal = new bootstrap.Modal(document.getElementById('galleryModal'));
        myModal.show();
    }


    $('.desktop-version .slider-for').on('click', '.slick-slide img', function() {
        var currentIndex = $('.desktop-version .slider-for').slick('slickCurrentSlide');
        openFullscreenGallery(currentIndex);
    });


    $('.mobile-version .slider-for-mobile').on('click', '.slick-slide img', function() {
        var currentIndex = $('.mobile-version .slider-for-mobile').slick('slickCurrentSlide');
        openFullscreenGallery(currentIndex);
    });


    $('#galleryModal').on('hidden.bs.modal', function () {
        if ($('.modal-slider').hasClass('slick-initialized')) {
            $('.modal-slider').slick('unslick');
        }
    });
});