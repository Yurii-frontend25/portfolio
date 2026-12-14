"use strict"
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