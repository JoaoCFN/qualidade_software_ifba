export class DiscountCalculator {
	applyDiscount(price, discount) {
		if (discount < 0 || discount > 100) throw new Error('Percentual inválido');

		return price - (price * discount) / 100;
	}
}