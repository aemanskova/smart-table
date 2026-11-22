import { createComparison, defaultRules } from "../lib/compare.js";

export function initFiltering(elements, indexes) {
    // @todo: #4.1 — заполнить выпадающие списки опциями
    Object.keys(indexes).forEach((elementName) => {
        elements[elementName].append(
            ...Object.values(indexes[elementName]).map(name => {
                // Создаем и возвращаем тег опции
                const option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                return option;
            })
        );
    });

    return (data, state, action) => {
        // @todo: #4.2 — обработать очистку поля
        if (action && action.name === 'clear') {
            // Получаем родительский элемент кнопки
            const parent = action.parentElement;
            // Ищем внутри него input
            const input = parent.querySelector('input');
            
            // Если инпут найден, очищаем его значение
            if (input) {
                input.value = '';
            }
            
            // Очищаем соответствующее поле в state, используя data-field кнопки
            const field = action.dataset.field;
            if (field) {
                state[field] = '';
            }
        }

        // @todo: #4.3 — настроить компаратор
        const compare = createComparison(defaultRules);

        // @todo: #4.5 — отфильтровать данные используя компаратор
        return data.filter(row => compare(row, state));
    }
}