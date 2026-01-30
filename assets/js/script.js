$(document).ready(function () {
    $(window).scroll(function () {
        // sticky navbar on scroll script
        if (this.scrollY > 20) {
            $('.navbar').addClass("sticky");
        } else {
            $('.navbar').removeClass("sticky");
        }

        // scroll-up button show/hide script
        if (this.scrollY > 500) {
            $('.scroll-up-btn').addClass("show");
        } else {
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // slide-up script
    $('.scroll-up-btn').click(function () {
        $('html').animate({ scrollTop: 0 });
        // removing smooth scroll on slide-up button click
        $('html').css("scrollBehavior", "auto");
    });

    $('.navbar .menu li a').click(function () {
        // applying again smooth scroll on menu items click
        $('html').css("scrollBehavior", "smooth");
    });

    // toggle menu/navbar script
    $('.menu-btn').click(function () {
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // typing text animation script
    var typed = new Typed(".typing", {
        // strings: ["Front end developer","Fresher","Technician", "Blogger", "Designer", "Freelancer","Manager"],
        strings: ["Front end developer", "backend developer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
    var typed = new Typed(".typing-3", {
        strings: ["Connect with me on :)"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    var typed = new Typed(".typing-2", {
        strings: ["Front end developer", "backend developer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // owl carousel script
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeOut: 2000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
                nav: false
            },
            600: {
                items: 2,
                nav: false
            },
            1000: {
                items: 3,
                nav: false
            }
        }
    });

    // Contact form AJAX submission
    $('#contact-form').on('submit', function (e) {
        e.preventDefault();

        const form = $(this);
        const submitBtn = $('#submit-btn');
        const btnText = $('.btn-text');
        const btnLoader = $('.btn-loader');
        const formMessage = $('#form-message');

        // Disable submit button and show loader
        submitBtn.prop('disabled', true);
        btnText.hide();
        btnLoader.show();
        formMessage.hide();

        // Get form data
        const formData = {
            name: $('#name').val(),
            email: $('#email').val(),
            subject: $('#subject').val(),
            message: $('#message').val()
        };

        // Send AJAX request
        $.ajax({
            url: form.attr('action'),
            type: 'POST',
            data: formData,
            dataType: 'json',
            headers: {
                'Accept': 'application/json'
            },
            success: function (response) {
                if (response.ok) {
                    formMessage.removeClass('error').addClass('success');
                    formMessage.html('<i class="fas fa-check-circle"></i> Thank you for your message! I will get back to you soon.');
                    formMessage.fadeIn();
                    form[0].reset(); // Clear form
                } else {
                    formMessage.removeClass('success').addClass('error');
                    if (response.errors) {
                        formMessage.html('<i class="fas fa-exclamation-circle"></i> ' + response.errors.map(error => error.message).join(", "));
                    } else {
                        formMessage.html('<i class="fas fa-exclamation-circle"></i> Oops! There was a problem submitting your form');
                    }
                    formMessage.fadeIn();
                }
            },
            error: function (xhr, status, error) {
                formMessage.removeClass('success').addClass('error');
                formMessage.html('<i class="fas fa-exclamation-circle"></i> An error occurred. Please try again later.');
                formMessage.fadeIn();
            },
            complete: function () {
                // Re-enable submit button and hide loader
                submitBtn.prop('disabled', false);
                btnText.show();
                btnLoader.hide();

                // Hide message after 5 seconds
                setTimeout(function () {
                    formMessage.fadeOut();
                }, 5000);
            }
        });
    });

    // Skill bar animation on scroll
    function animateSkillBars() {
        $('.skills-content .line').each(function () {
            const skillBar = $(this);
            const skillBarOffset = skillBar.offset().top;
            const windowHeight = $(window).height();
            const scrollTop = $(window).scrollTop();

            if (scrollTop + windowHeight > skillBarOffset + 100) {
                skillBar.addClass('animate');
            }
        });
    }

    // Trigger skill bar animation on scroll
    $(window).on('scroll', animateSkillBars);
    animateSkillBars(); // Initial check
});