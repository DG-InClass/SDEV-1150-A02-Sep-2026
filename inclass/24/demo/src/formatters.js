// src/formatters.js
export function formatCurrency(value, locale = 'en-CA', currency = 'CAD') {
    const result = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency
    });

    return result.format(value);
}

export function pluralizeItem(count) {
    return count === 1 ? '1 item' : `${count} items`;
}
