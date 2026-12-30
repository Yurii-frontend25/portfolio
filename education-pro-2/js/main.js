"use strict"

const htmlElement = document.documentElement;
const iconMenu = document.querySelector('.icon-menu');

function toggleMenu(forceState) {
	if (!iconMenu) return;
	const isOpen = typeof forceState === 'boolean'
		? forceState
		: !htmlElement.classList.contains('menu-open');

	htmlElement.classList.toggle('menu-open', isOpen);
	iconMenu.setAttribute('aria-expanded', String(isOpen));
	iconMenu.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

document.addEventListener('click', (e) => {
	const targetItem = e.target;

	if (targetItem.closest('.icon-menu')) {
		toggleMenu();
	} else if (targetItem.closest('.menu__link') && htmlElement.classList.contains('menu-open')) {
		toggleMenu(false);
	}
});

document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape' && htmlElement.classList.contains('menu-open')) {
		toggleMenu(false);
		iconMenu?.focus();
	}
});
//===================================================================================================
const menuItems = document.querySelectorAll('.menu__list li');
if (menuItems.length) {
	menuItems.forEach((item, index) => {
		item.style.setProperty('--i', index + 1);
	});
}
//===================================================================================================
// header-scroll
const header = document.querySelector('.header');
function handleHeaderScroll() {
	if (!header) return;
	header.classList.toggle('scroll', window.scrollY > 20);
}
window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll();
//===================================================================================================
