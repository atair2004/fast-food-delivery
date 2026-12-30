/* 1. فلترة المنيو */
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".items-grid .item-box[data-category]");

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");

        const category = btn.dataset.category;
        menuItems.forEach(function (item) {
            if (category === "all" || item.dataset.category === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

/* 2. نموذج التواصل */
const contactForm = document.getElementById("form-contact");
const contactStatus = document.getElementById("contact-status");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("sender-email").value.trim();

        if (!email.includes("@")) {
            contactStatus.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
            return;
        }
        
        contactStatus.textContent = "تم استلام رسالتك بنجاح.";
        contactForm.reset();
    });
}

/* 3. نافذة الطلب */
const buyButtons = document.querySelectorAll(".buy-btn");
const orderPopup = document.getElementById("popup-order");
const closePopupBtn = document.getElementById("popup-close");
const chosenItemText = document.getElementById("chosen-item");
const orderForm = document.getElementById("form-order");
const orderStatus = document.getElementById("order-status");

let currentOrderItem = "";

buyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        if (!orderPopup) return;
        currentOrderItem = btn.dataset.item;
        chosenItemText.textContent = "الطلب: " + currentOrderItem;
        orderStatus.textContent = "";
        orderPopup.classList.add("open");
        orderPopup.setAttribute("aria-hidden", "false");
    });
});

if (closePopupBtn && orderPopup) {
    closePopupBtn.addEventListener("click", function () {
        orderPopup.classList.remove("open");
        orderPopup.setAttribute("aria-hidden", "true");
    });

    orderPopup.addEventListener("click", function (e) {
        if (e.target === orderPopup) {
            orderPopup.classList.remove("open");
            orderPopup.setAttribute("aria-hidden", "true");
        }
    });
}

if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("buyer-email").value.trim();

        if (!email.includes("@")) {
            orderStatus.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
            return;
        }

        orderStatus.textContent = "تم استلام طلبك (" + currentOrderItem + ") بنجاح.";
        orderForm.reset();
    });
}

/* 4. سلايدر البنر */
const bannerSlides = document.querySelectorAll(".banner-slider .banner-slide");
const bannerSlider = document.querySelector(".banner-slider");
const prevBtn = document.getElementById("btn-prev");
const nextBtn = document.getElementById("btn-next");
let currentSlide = 0;
let slideTimer = null;

function showSlide(index) {
    if (bannerSlides.length === 0) return;
    bannerSlides.forEach(function (slide) {
        slide.classList.remove("active");
    });
    currentSlide = (index + bannerSlides.length) % bannerSlides.length;
    bannerSlides[currentSlide].classList.add("active");
}

function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(function () {
        showSlide(currentSlide + 1);
    }, 4000);
}

if (bannerSlides.length > 0) {
    if (prevBtn) {
        prevBtn.addEventListener("click", function (e) {
            e.preventDefault();
            showSlide(currentSlide - 1);
            startAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function (e) {
            e.preventDefault();
            showSlide(currentSlide + 1);
            startAutoSlide();
        });
    }

    if (bannerSlider) {
        bannerSlider.addEventListener("mouseenter", function () {
            clearInterval(slideTimer);
        });

        bannerSlider.addEventListener("mouseleave", function () {
            startAutoSlide();
        });
    }

    startAutoSlide();
}