import { calculateFinalPrice, calculateSavings, formatCurrency, OfferPriceData } from '../offerCalculations';

describe('offerCalculations', () => {

  describe('calculateFinalPrice', () => {
    it('debe calcular precio final con descuento en dinero', () => {
      const data: OfferPriceData = {
        price: 100,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 20,
      };
      expect(calculateFinalPrice(data)).toBe(80);
    });

    it('debe calcular precio final con descuento en porcentaje', () => {
      const data: OfferPriceData = {
        price: 200,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 25,
      };
      expect(calculateFinalPrice(data)).toBe(150);
    });

    it('no debe retornar un precio negativo (descuento > precio)', () => {
      const data: OfferPriceData = {
        price: 50,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 100,
      };
      expect(calculateFinalPrice(data)).toBe(0);
    });

    it('debe retornar 0 si el precio es NaN', () => {
      const data: OfferPriceData = {
        price: NaN,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 20,
      };
      expect(calculateFinalPrice(data)).toBe(0);
    });

    it('debe retornar el precio original si no hay descuento definido', () => {
      const data: OfferPriceData = {
        price: 100,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: undefined,
      };
      expect(calculateFinalPrice(data)).toBe(100);
    });

    it('debe manejar porcentaje de 100%', () => {
      const data: OfferPriceData = {
        price: 500,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 100,
      };
      expect(calculateFinalPrice(data)).toBe(0);
    });

    it('debe manejar porcentaje de 0%', () => {
      const data: OfferPriceData = {
        price: 500,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 0,
      };
      expect(calculateFinalPrice(data)).toBe(500);
    });

    it('debe manejar descuento en dinero de 0', () => {
      const data: OfferPriceData = {
        price: 100,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 0,
      };
      expect(calculateFinalPrice(data)).toBe(100);
    });
  });

  describe('calculateSavings', () => {
    it('debe calcular ahorro con descuento en dinero', () => {
      const data: OfferPriceData = {
        price: 100,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 30,
      };
      expect(calculateSavings(data)).toBe(30);
    });

    it('debe calcular ahorro con descuento en porcentaje', () => {
      const data: OfferPriceData = {
        price: 200,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 10,
      };
      expect(calculateSavings(data)).toBe(20);
    });

    it('debe retornar 0 si precio es NaN', () => {
      const data: OfferPriceData = {
        price: NaN,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 20,
      };
      expect(calculateSavings(data)).toBe(0);
    });

    it('no debe retornar un ahorro negativo', () => {
      const data: OfferPriceData = {
        price: 100,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 0,
      };
      expect(calculateSavings(data)).toBe(0);
    });
  });

  describe('formatCurrency', () => {
    it('debe formatear un número simple', () => {
      expect(formatCurrency(100)).toBe('100.00');
    });

    it('debe agregar separadores de miles', () => {
      expect(formatCurrency(1234567.89)).toBe('1,234,567.89');
    });

    it('debe manejar cero', () => {
      expect(formatCurrency(0)).toBe('0.00');
    });

    it('debe manejar NaN', () => {
      expect(formatCurrency(NaN)).toBe('0.00');
    });

    it('debe redondear a 2 decimales', () => {
      expect(formatCurrency(99.999)).toBe('100.00');
    });

    it('debe formatear números pequeños', () => {
      expect(formatCurrency(0.5)).toBe('0.50');
    });
  });
});
