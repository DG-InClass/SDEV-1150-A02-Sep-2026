// tests/formatters.spec.js
import { describe, expect, test, it } from 'vitest';
import { formatCurrency, pluralizeItem } from '../src/formatters';

describe('formatters', () => {
    it.each([
        { amount: 12.5, expected: '$12.50' }, // first test data
        { amount: 42, expected: '$42.00' },
    ])
    ('formats money for Canadian English readers', ({ amount, expected }) => {
        // Arrange - set up all our inputs for our system
        // const amount = 12.5;
        // Act - run the function that we are designing
        const result = formatCurrency(amount);
        // Assert - check the results to see if it matches our expectations
        expect(result).toBe(expected);
    });

    it('formats Euro money for Canadian English reader', () => {
        // Arrange
        let locale = 'en-CA', currency = 'EUR';
        // Act
        const result = formatCurrency(9.5, locale, currency);
        // Assert
        expect(result).toBe('€9.50'); // 
    });

    it('uses the singular word item for a count of 1', () => {
        const count = 1;
        const label = pluralizeItem(count);
        expect(label).toBe('1 item');
    });

    it('users the plural word items for any other count', () => {
        // Arrange
        const counts = [0, 2, 10];
        // Act
        const labels = counts.map(pluralizeItem); // You should recognize the .map
        // Assert
        expect(labels).toEqual(['0 items', '2 items', '10 items']);
    });
});
