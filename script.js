AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: 'ease-out-cubic'
    });




document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".bg-hero-slide");
    const progressItems = document.querySelectorAll(".bg-progress-item");

    const nextBtn = document.querySelector(".bg-next");
    const prevBtn = document.querySelector(".bg-prev");

    let currentSlide = 0;
    let autoSlide;

    const slideDuration = 3000;


    /* =========================
       SHOW SLIDE
    ========================= */

    function showSlide(index) {

        // Remove active from all slides
        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        // Remove active from progress bars
        progressItems.forEach(function (item) {
            item.classList.remove("active");
        });


        // Add active to current slide
        slides[index].classList.add("active");

        // Add active to current progress
        if (progressItems[index]) {
            progressItems[index].classList.add("active");
        }

        currentSlide = index;
    }


    /* =========================
       NEXT SLIDE
    ========================= */

    function nextSlide() {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }


    /* =========================
       PREVIOUS SLIDE
    ========================= */

    function previousSlide() {

        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    }


    /* =========================
       START AUTO SLIDER
    ========================= */

    function startAutoSlider() {

        clearInterval(autoSlide);

        autoSlide = setInterval(function () {
            nextSlide();
        }, slideDuration);
    }


    /* =========================
       NEXT BUTTON
    ========================= */

    if (nextBtn) {

        nextBtn.addEventListener("click", function () {

            nextSlide();
            startAutoSlider();

        });

    }


    /* =========================
       PREVIOUS BUTTON
    ========================= */

    if (prevBtn) {

        prevBtn.addEventListener("click", function () {

            previousSlide();
            startAutoSlider();

        });

    }


    /* =========================
       INITIAL SLIDE
    ========================= */

    showSlide(0);

    startAutoSlider();


    /* =========================
       MOBILE SWIPE
    ========================= */

    const hero =
        document.querySelector(".premium-bg-hero");

    let touchStartX = 0;
    let touchEndX = 0;


    if (hero) {

        hero.addEventListener("touchstart", function (e) {

            touchStartX =
                e.changedTouches[0].screenX;

        }, { passive: true });


        hero.addEventListener("touchend", function (e) {

            touchEndX =
                e.changedTouches[0].screenX;

            const swipeDistance =
                touchStartX - touchEndX;


            if (swipeDistance > 50) {

                // Swipe left
                nextSlide();
                startAutoSlider();

            }
            else if (swipeDistance < -50) {

                // Swipe right
                previousSlide();
                startAutoSlider();

            }

        }, { passive: true });

    }

});









document.addEventListener("DOMContentLoaded", function () {


    const contactForm = document.getElementById("kasiContactForm");


    if (!contactForm) return;


    const submitButton = contactForm.querySelector(

        ".kasi-contact-submit"

    );


    const statusMessage = document.getElementById(

        "kasiContactStatus"

    );


    const phoneInput = document.getElementById(

        "kasiCustomerPhone"

    );


    /* Allow Only Numbers In Phone Field */

    phoneInput.addEventListener("input", function () {

        this.value = this.value

            .replace(/[^0-9]/g, "")

            .slice(0, 10);

    });


    /* WhatsApp Form Submission */

    contactForm.addEventListener("submit", function (event) {


        event.preventDefault();


        statusMessage.textContent = "";


        /* Get Customer Details */

        const name = document.getElementById(

            "kasiCustomerName"

        ).value.trim();


        const phone = document.getElementById(

            "kasiCustomerPhone"

        ).value.trim();


        const location = document.getElementById(

            "kasiCustomerLocation"

        ).value.trim();


        const service = document.getElementById(

            "kasiCustomerService"

        ).value;


        const message = document.getElementById(

            "kasiCustomerMessage"

        ).value.trim();


        /* Validate Customer Name */

        if (name.length < 2) {

            statusMessage.textContent =

                "Please enter your full name.";

            document.getElementById(

                "kasiCustomerName"

            ).focus();

            return;

        }


        /* Validate Phone Number */

        if (!/^[0-9]{10}$/.test(phone)) {

            statusMessage.textContent =

                "Please enter a valid 10-digit mobile number.";

            phoneInput.focus();

            return;

        }


        /* Validate Location */

        if (location.length < 2) {

            statusMessage.textContent =

                "Please enter your location.";

            document.getElementById(

                "kasiCustomerLocation"

            ).focus();

            return;

        }


        /* Validate Service */

        if (!service) {

            statusMessage.textContent =

                "Please select your required service.";

            document.getElementById(

                "kasiCustomerService"

            ).focus();

            return;

        }


        /* Business WhatsApp Number */

        const whatsappNumber = contactForm.dataset.whatsapp;


        if (!/^91[0-9]{10}$/.test(whatsappNumber)) {

            statusMessage.textContent =

                "WhatsApp enquiry is currently unavailable. Please contact us directly.";

            return;

        }


        /* WhatsApp Message Format */

        const whatsappMessage =

`Hello Sri Vardhan Safety Nets and Invisible Grills,

I am interested in your safety net installation services in Bangalore.

*CUSTOMER DETAILS*

*Name:* ${name}
*Phone Number:* +91 ${phone}
*Location:* ${location}
*Required Service:* ${service}

*Requirements:*
${message || "Please provide more information and an estimated quotation."}

Please contact me regarding the installation.

Thank you!`;


        /* Create WhatsApp URL */

        const whatsappURL =

            "https://wa.me/" +

            whatsappNumber +

            "?text=" +

            encodeURIComponent(whatsappMessage);


        /* Redirect Directly To WhatsApp */

        window.location.href = whatsappURL;


    });


    /* Enable Form After JavaScript Loads */

    submitButton.disabled = false;


});




document.addEventListener("DOMContentLoaded", function () {

    const toggleBtn = document.getElementById("svNavbarToggle");
    const mobileNav = document.getElementById("mainNav");

    if (!toggleBtn || !mobileNav) return;

    function setMenuState(isOpen) {

        mobileNav.classList.remove("collapsing");
        mobileNav.classList.add("collapse");
        mobileNav.classList.toggle("show", isOpen);

        mobileNav.style.removeProperty("height");

        toggleBtn.setAttribute("aria-expanded", String(isOpen));

        toggleBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    }

    toggleBtn.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopImmediatePropagation();

        const isOpen = mobileNav.classList.contains("show");

        setMenuState(!isOpen);

    }, true);

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            setMenuState(false);
        }

    });

    setMenuState(false);

});