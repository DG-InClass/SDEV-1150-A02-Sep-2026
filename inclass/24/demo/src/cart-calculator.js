// src/cart-calculator.js
export function calculateCartTotal(items, discount = 0) {
    // Guard clause
    if (discount < 0 || discount > 1) {
        throw new RangeError('Discount rate must be between 0 and 1');
    }
    
    let total = 0;
    for(let index = 0; index < items.length; index++){
        let price = items[index].price;
        let qty = items[index].quantity;
        total += price * qty;
    }
    total -= total * discount;
    return total;
}
