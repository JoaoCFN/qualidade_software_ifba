import { DiscountCalculator } from './DiscountCalculator.js';

describe('DiscountCalculator', () => {
	let discountCalculator;

	beforeEach(() => {
		discountCalculator = new DiscountCalculator();
	});

	describe('applyDiscount', () => {
		test('should apply the discount correctly', () => {
			const finalPrice = discountCalculator.applyDiscount(100, 10);

			expect(finalPrice).toBe(90);
		});

		test('should return total price if discount is zero', () => {
			const finalPrice = discountCalculator.applyDiscount(400, 0);

			expect(finalPrice).toBe(400);
		});

		test('should handle 100% of discount', () => {
			const finalPrice = discountCalculator.applyDiscount(300, 100);

			expect(finalPrice).toBe(0);
		});

		test('should handle with invalid discount', () => {
			expect(() => discountCalculator.applyDiscount(300, -120)).toThrow('Percentual inválido')
		});
	});
});