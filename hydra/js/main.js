"use strict"
//=================================================================================================================================
document.addEventListener('click', documentActions);

function documentActions(e) {
	const targetElement = e.target;
	const iconMenu = document.querySelector('.icon-menu');

	if (targetElement.closest('.icon-menu')) {
		const isOpen = document.body.classList.toggle('menu-open');
		if (iconMenu) {
			iconMenu.setAttribute('aria-expanded', isOpen);
		}
	}

	if (targetElement.closest('.menu__body a') && document.body.classList.contains('menu-open')) {
		document.body.classList.remove('menu-open');
		if (iconMenu) {
			iconMenu.setAttribute('aria-expanded', 'false');
		}
	}
}
//=================================================================================================================================
const header = document.querySelector('.header');

if (header) {
	const toggleHeaderScroll = () => {
		header.classList.toggle('scroll', window.scrollY > 0);
	};
	window.addEventListener('scroll', toggleHeaderScroll, { passive: true });
	toggleHeaderScroll();
}
// =================================================
// // Contacts slider
// if (document.querySelector('.contacts__slider')) {
// 	new Swiper('.contacts__slider', {
// 		observer: true,
// 		observeParents: true,
// 		speed: 700,
// 		spaceBetween: 10,
// 		navigation: {
// 			nextEl: '.controls-contacts__arrow--next',
// 			prevEl: '.controls-contacts__arrow--prev',
// 		},
// 		keyboard: {
// 			enabled: true,
// 		},
// 		breakpoints: {
// 			320: {
// 				slidesPerView: 1,
// 				allowTouchMove: true,
// 			},
// 			702: {
// 				slidesPerView: 2,
// 				allowTouchMove: true,
// 			},
// 			993: {
// 				slidesPerView: 3,
// 				allowTouchMove: false,
// 			},

// 		},
// 	});
// }
// // =================================================
// // Why slider
// if (document.querySelector('.cards__slider')) {
// 	new Swiper('.cards__slider', {
// 		observer: true,
// 		observeParents: true,
// 		grabCursor: true,
// 		speed: 700,
// 		watchOverflow: true,
// 		spaceBetween: 15,
// 		allowTouchMove: true,
// 		navigation: {
// 			nextEl: '.controls__arrow--next',
// 			prevEl: '.controls__arrow--prev',
// 		},
// 		breakpoints: {
// 			600: {
// 				slidesPerView: 2,
// 				allowTouchMove: true,
// 			},
// 			901: {
// 				slidesPerView: 3,
// 				allowTouchMove: true,
// 			},
// 			1300: {
// 				slidesPerView: 4,
// 				allowTouchMove: false,
// 			},
// 		},
// 	});
// }
// // =================================================
// // Partners slider
// if (document.querySelector('.partners__slider')) {
// 	new Swiper('.partners__slider', {
// 		observer: true,
// 		observeParents: true,
// 		grabCursor: true,
// 		speed: 700,
// 		watchOverflow: true,
// 		spaceBetween: 10,
// 		slidesPerView: 1,
// 		navigation: {
// 			nextEl: '.controls__arrow--partners-next',
// 			prevEl: '.controls__arrow--partners-prev',
// 		},
// 		breakpoints: {
// 			650: {
// 				slidesPerView: 2,
// 				spaceBetween: 15,
// 			},
// 			961: {
// 				slidesPerView: 3,
// 				spaceBetween: 20,
// 			},
// 			1201: {
// 				slidesPerView: 4,
// 				spaceBetween: 20,
// 				allowTouchMove: false,
// 			},
// 		},
// 	});
// }
// // =================================================
// // Build slider
// if (document.querySelector('.build__slider')) {
// 	new Swiper('.build__slider', {
// 		observer: true,
// 		observeParents: true,
// 		slidesPerView: 1,
// 		grabCursor: true,
// 		speed: 700,
// 		autoHeight: true,
// 		watchOverflow: true,
// 		spaceBetween: 10,
// 		navigation: {
// 			nextEl: '.controls__arrow--build-next',
// 			prevEl: '.controls__arrow--build-prev',
// 		},
// 		breakpoints: {
// 			675: {
// 				slidesPerView: 2,
// 			},
// 			992: {
// 				slidesPerView: 3,
// 			},
// 			1201: {
// 				slidesPerView: 4,
// 				allowTouchMove: false,
// 			},
// 		},
// 	});
// }
// Утилита ленивой инициализации Swiper при прокрутке
const initLazySwiper = (selector, options) => {
	const sliderEl = document.querySelector(selector);
	if (!sliderEl) return;

	if (!('IntersectionObserver' in window)) {
		new Swiper(sliderEl, options);
		return;
	}

	const observer = new IntersectionObserver((entries, obs) => {
		if (entries[0].isIntersecting) {
			new Swiper(sliderEl, options);
			obs.disconnect();
		}
	}, { rootMargin: '200px' });

	observer.observe(sliderEl);
};

// =================================================
// Contacts slider (первый экран — запускаем сразу)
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

// =================================================
// Why slider (ленивая инициализация)
initLazySwiper('.cards__slider', {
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

// =================================================
// Partners slider (ленивая инициализация)
initLazySwiper('.partners__slider', {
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

// =================================================
// Build slider (ленивая инициализация)
initLazySwiper('.build__slider', {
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
//==================================================
/**
 * Dynamic Adaptive
 * Объект-обертка, чтобы не создавать глобальных переменных
 */
window.DynamicAdapt = (function () {

	/**
	 * Основная функция инициализации
	 * @param {'min' | 'max'} type 
	 */
	function init(type = 'max') {
		const CLASS_NAME = '_dynamic_adapt_';
		const ATTR_NAME = 'data-da';

		// Вспомогательные утилиты
		const isNumber = (value) => !isNaN(value) && value !== '' && value !== null;
		const getIndexInParent = (el, parent) => Array.prototype.indexOf.call(parent.children, el);

		// Логика перемещения назад
		const moveBack = (dNode) => {
			const { parent, element, index } = dNode;
			element.classList.remove(CLASS_NAME);
			const targetChild = parent.children[index];

			if (index >= 0 && targetChild) {
				targetChild.before(element);
			} else {
				parent.append(element);
			}
		};

		// Логика перемещения вперед
		const moveTo = (dNode) => {
			const { to, element, order } = dNode;
			dNode.index = getIndexInParent(element, element.parentElement);
			element.classList.add(CLASS_NAME);

			if (order === 'last' || order >= to.children.length) {
				to.append(element);
				return;
			}
			if (order === 'first') {
				to.prepend(element);
				return;
			}
			to.children[order].before(element);
		};

		// Сортировка узлов
		const sortDNodes = (items) => {
			const isMin = type === 'min';
			return [...items].sort((a, b) => {
				if (a.breakpoint === b.breakpoint) {
					if (a.order === b.order) return 0;
					if (a.order === 'first' || b.order === 'last') return isMin ? 1 : -1;
					if (a.order === 'last' || b.order === 'first') return isMin ? -1 : 1;
					return 0;
				}
				return isMin ? a.breakpoint - b.breakpoint : b.breakpoint - a.breakpoint;
			});
		};

		// Сбор всех элементов с атрибутом
		const getDNodes = () => {
			const elements = document.querySelectorAll('[' + ATTR_NAME + ']');
			const result = [];

			for (let i = 0; i < elements.length; i++) {
				const el = elements[i];
				const attr = el.getAttribute(ATTR_NAME);
				if (!attr) continue;

				const parts = attr.split(',').map((val) => val.trim());
				const toSelector = parts[0];
				const breakpoint = parts[1] || '767';
				const order = parts[2] || 'last';

				const to = document.querySelector(toSelector);

				if (to && el.parentElement) {
					result.push({
						parent: el.parentElement,
						element: el,
						to: to,
						breakpoint: breakpoint,
						order: isNumber(order) ? Number(order) : order,
						index: -1,
					});
				}
			}
			return sortDNodes(result);
		};

		const dNodes = getDNodes();

		// Создание уникальных медиа-запросов
		const uniqPoints = [...new Set(dNodes.map(node => node.breakpoint))];

		uniqPoints.forEach(breakpoint => {
			const query = '(' + type + '-width: ' + breakpoint + 'px)';
			const matchMedia = window.matchMedia(query);
			const filteredNodes = dNodes.filter(node => node.breakpoint === breakpoint);

			const handler = () => {
				if (matchMedia.matches) {
					filteredNodes.forEach(moveTo);
				} else {
					// Важно: возвращаем элементы в обратном порядке для корректности индексов
					[...filteredNodes].reverse().forEach(node => {
						if (node.element.classList.contains(CLASS_NAME)) {
							moveBack(node);
						}
					});
				}
			};
			matchMedia.addEventListener('change', handler);
			handler();
		});
	}

	// Публичный метод для запуска
	return {
		run: init
	};
})();

// Запуск:
DynamicAdapt.run('max')

