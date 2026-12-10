// tests/cart-calculator.spec.js
import { describe, it, expect } from 'vitest';
import { calculateCartTotal } from '../src/cart-calculator';

describe('cart calculations', () => {
    it('calculates a line total', () => {
        // Arrange: create one cart item.
        const given = [ { price: 5, quantity: 3} ];
        // Act: call calculateCartTotal()
        const actual = calculateCartTotal(given);
        // Assert: expect the result to match price * qty
        expect(actual).toBe(15);
    });

    it('calculates a total from several items', () => {
        // Arrange
        const given = [
            { price: 7.5, quantity: 2 }, // ==> 15.00
            { price: 1.25, quantity: 4 },// ==>  5.00
        ];
        // Act
        const actual = calculateCartTotal(given);
        // Assert
        expect(actual).toBe(20);
    });

    it('applies a percentage discount', () => {
        // Arrange
        const given = [
            { price: 7.5, quantity: 2 }, // ==> 15.00
            { price: 1.25, quantity: 4 },// ==>  5.00
        ];
        const givenDiscount = 0.10; // 10%
        // Act
        const actual = calculateCartTotal(given, givenDiscount);
        // Assert
        expect(actual).toBe(18);
    });

    it.each([1.01, -0.01])
    ('throws a useful error for an invalid discount rate', (givenDiscount) => {
        // Arrange
        const given = [
            { price: 7.5, quantity: 2 }, // ==> 15.00
            { price: 1.25, quantity: 4 },// ==>  5.00
        ];
        // const givenDiscount = 0.10; // 10%
        // Act
        const action = () => calculateCartTotal(given, givenDiscount);
        // Assert
        expect(action).toThrow(RangeError);
        expect(action).toThrow('between 0 and 1');
    });
});
