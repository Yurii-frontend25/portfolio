"use strict"
// =================================================
// Sliders
function initSliders() {
	// Contacts slider
	if (document.querySelector('.contacts__slider')) {
		new Swiper('.contacts__slider', {
			speed: 700,
			spaceBetween: 10,
			navigation: {
				nextEl: '.controls-contacts__arrow--next',
				prevEl: '.controls-contacts__arrow--prev',
			},
			keyboard: {
				enabled: true,
			},
			breakpoints: {
				320: {
					slidesPerView: 1,
					allowTouchMove: true,
				},
				702: {
					slidesPerView: 2,
					allowTouchMove: true,
				},
				1027: {
					slidesPerView: 3,
					allowTouchMove: false,
				},
			},
		});
	}

	// Why slider
	if (document.querySelector('.cards__slider')) {
		new Swiper('.cards__slider', {
			grabCursor: true,
			speed: 700,
			watchOverflow: true,
			spaceBetween: 15,
			allowTouchMove: true,
			navigation: {
				nextEl: '.controls__arrow--next',
				prevEl: '.controls__arrow--prev',
			},
			breakpoints: {
				600: {
					slidesPerView: 2,
					allowTouchMove: true,
				},
				901: {
					slidesPerView: 3,
					allowTouchMove: true,
				},
				1300: {
					slidesPerView: 4,
					allowTouchMove: false,
				},
			},
		});
	}

	// Partners slider
	if (document.querySelector('.partners__slider')) {
		new Swiper('.partners__slider', {
			grabCursor: true,
			speed: 700,
			watchOverflow: true,
			spaceBetween: 10,
			slidesPerView: 1,
			navigation: {
				nextEl: '.controls__arrow--partners-next',
				prevEl: '.controls__arrow--partners-prev',
			},
			breakpoints: {
				650: {
					slidesPerView: 2,
					spaceBetween: 15,
				},
				961: {
					slidesPerView: 3,
					spaceBetween: 20,
				},
				1201: {
					slidesPerView: 4,
					spaceBetween: 20,
					allowTouchMove: false,
				},
			},
		});
	}

	// Build slider
	if (document.querySelector('.build__slider')) {
		new Swiper('.build__slider', {
			slidesPerView: 1,
			grabCursor: true,
			speed: 700,
			autoHeight: true,
			watchOverflow: true,
			spaceBetween: 10,
			navigation: {
				nextEl: '.controls__arrow--build-next',
				prevEl: '.controls__arrow--build-prev',
			},
			breakpoints: {
				675: {
					slidesPerView: 2,
				},
				992: {
					slidesPerView: 3,
				},
				1201: {
					slidesPerView: 4,
					allowTouchMove: false,
				},
			},
		});
	}
}

function initSlidersOnVisible() {
	const sliders = document.querySelectorAll('.contacts__slider, .cards__slider, .partners__slider, .build__slider');
	if (!sliders.length) return;

	let swiperLoaded = false;

	const loadSwiper = () => {
		if (swiperLoaded) return;
		swiperLoaded = true;

		const script = document.createElement('script');
		script.src = 'js/swiper-bundle.min.js';
		script.onload = initSliders;
		document.body.appendChild(script);
	};

	if (!('IntersectionObserver' in window)) {
		loadSwiper();
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				observer.disconnect();
				loadSwiper();
			}
		},
		{ rootMargin: '250px' }
	);

	sliders.forEach((slider) => observer.observe(slider));
}

initSlidersOnVisible();