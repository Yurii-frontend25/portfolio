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
//==================================================

