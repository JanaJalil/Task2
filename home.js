document.addEventListener("DOMContentLoaded", function () {
    const heroVideo = document.getElementById("hero-Video");
    const playPauseBtn = document.getElementById("playPauseImg");
    const settingIcon = document.getElementById("setting-img");
    const settingOptions = document.getElementById("setting-options");

 const playButtons = document.querySelectorAll(".play-button");

    playButtons.forEach(button => {
        button.addEventListener("click", function () {
            const video = this.closest(".video-container").querySelector(".testimonial-video");

            if (video.paused) {
                video.play();
                this.textContent = "⏸ Pause";
            } else {
                video.pause();
                this.textContent = "▶️ Play";
            }
        });
    });

    if (settingIcon && settingOptions) {
        settingIcon.addEventListener("click", () => {
            settingOptions.style.display =
                settingOptions.style.display === "flex" ? "none" : "flex";
        });
    }

    if (heroVideo && playPauseBtn) {
        playPauseBtn.addEventListener("click", () => {
            if (heroVideo.paused) {
                heroVideo.play();
            } else {
                heroVideo.pause();
            }
        });
    }

    const testimonialVideoCard = document.querySelector(
        ".test-img2.video-testimonial"
    );
    if (testimonialVideoCard) {
        const video = testimonialVideoCard.querySelector(".testimonial-video");
        const playButton = testimonialVideoCard.querySelector(".play-button");

        if (video && playButton) {
            playButton.addEventListener("click", function () {
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
            });
        }
    }

    $(document).ready(function () {
        $(window).scroll(function () {
            const scrollTop = $(window).scrollTop();
            if (scrollTop > 620) {
                $("#video-footer").addClass("footer-fixed");
            } else {
                $("#video-footer").removeClass("footer-fixed");
            }
        });
    });

    const heroSwiper = new Swiper(".hero-swiper", {
        effect: "flip",
        flipEffect: {
            slideShadows: false,
        },
        loop: true,
        autoplay: {
            delay: 3000,
        },
    });

    const testimonialSwiper = new Swiper(".testimonial-swiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: false,
        freeMode: false,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 30,
            },
        },
    });

    const swiperWrapper = document.querySelector(".mySwiper .swiper-wrapper");

    const nameToCode = {
        us: "United States",
        fr: "France",
        jp: "Japan",
        au: "Australia",
        it: "Italy",
        ae: "United Arab Emirates",
        za: "South Africa",
        es: "Spain",
        ca: "Canada",
        gb: "United Kingdom",
        gr: "Greece",
    };
    const countryNameToCode = {};
    for (const [code, name] of Object.entries(nameToCode)) {
        countryNameToCode[name.toLowerCase()] = code;
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price);
    };

    const renderProperties = (properties) => {
        if (!swiperWrapper) {
            console.error("Swiper wrapper not found. Cannot render properties.");
            return;
        }

        swiperWrapper.innerHTML = "";

        properties.forEach((pro) => {
            const primaryPhoto = pro.photos.find((photo) => photo.role === "primary");
            const imageUrl = primaryPhoto
                ? primaryPhoto.url
                : "project-1-keyverge-JanaJalil/placeholder.jpg";
            const countryCode = countryNameToCode[pro.country.toLowerCase()];
            const flagUrl = countryCode
                ? `https://flagcdn.com/24x18/${countryCode}.png`
                : "project-1-keyverge-JanaJalil/placeholder-flag.png";

            const cardHtml = `
               <div class="swiper-slide">
                    <a href="details.html?id=${pro.id}">
                        <img src="${imageUrl}" alt="Property in ${pro.city}" class="stacked-image">
                        <div class="card-details">
                            <div class="card-top">
                                <div class="info-tag"><img src="project-1-keyverge-JanaJalil/size.svg" alt="size" class="size"> ${pro.space}</div>
                                <div class="info-tag"><img src="project-1-keyverge-JanaJalil/shower.svg" alt="bathrooms" class="shower">${pro.bathrooms}</div>
                                <div class="info-tag"><img src="project-1-keyverge-JanaJalil/bedroom.svg" alt="bedrooms" class="bedroom">${pro.bedrooms}</div>
                            </div>
                            <div class="all-det">
                            <div class="hexagon-icon">
                            <img src="${flagUrl}" alt="${pro.country} Flag" class="flag-icon">

                            </div>

                            <div class="card-bottom">
                            <div class="icons1"> 
                                <h2 class="card-location">${pro.city}, ${pro.country}</h2>
                                <img src="project-1-keyverge-JanaJalil/arrow-explore.svg" class="explore-arrow" alt="Explore arrow">
                          </div>
                          <div class="icons2"> 
                                <h1 class="card-location">${formatPrice(pro.price)}</h1>
                                </div>
                                </div>
</div>

                        </div>
                    </a>
                </div>
            `;
            swiperWrapper.insertAdjacentHTML("beforeend", cardHtml);
        });

        const propertiesSwiper = new Swiper(".mySwiper", {
            effect: "cards",
            grabCursor: true,
            initialSlide: 1,
        });
    };

    fetch(
            "https://mohammad-elfar-testing.s3.eu-central-1.amazonaws.com/properties.json"
        )
        .then(response => response.json())
        .then((data) => {
            const featuredProperties = data.properties.filter(property => property.is_featured === true);
            renderProperties(featuredProperties);
        })
        .catch((error) => {
            console.error("Error fetching properties:", error);
            if (swiperWrapper) {
                swiperWrapper.innerHTML = `
                    <div class="swiper-slide text-center text-red-500 text-xl d-flex justify-content-center align-items-center">
                        Failed to load properties. Please try again later.
                    </div>`;
            }
        });
});