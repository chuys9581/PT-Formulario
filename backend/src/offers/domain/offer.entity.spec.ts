import { Offer, OfferProps } from './offer.entity';

describe('Offer Entity', () => {
  const validProps: OfferProps = {
    name: 'Promo Verano',
    description: 'Gran descuento de temporada',
    price: 100,
    offerType: 'MONEY_DISCOUNT',
    discountAmount: 20,
    startDate: new Date('2026-07-01'),
    endDate: new Date('2026-07-31'),
  };

  describe('Creación válida', () => {
    it('debe crear una oferta con datos válidos', () => {
      const offer = new Offer(validProps);

      expect(offer.name).toBe('Promo Verano');
      expect(offer.description).toBe('Gran descuento de temporada');
      expect(offer.price).toBe(100);
      expect(offer.offerType).toBe('MONEY_DISCOUNT');
      expect(offer.discountAmount).toBe(20);
    });

    it('debe generar un ID automáticamente', () => {
      const offer = new Offer(validProps);
      expect(offer.id).toBeDefined();
      expect(typeof offer.id).toBe('string');
      expect(offer.id.length).toBeGreaterThan(0);
    });

    it('debe usar el ID proporcionado si se da uno', () => {
      const offer = new Offer({ ...validProps, id: 'custom-id-123' });
      expect(offer.id).toBe('custom-id-123');
    });

    it('debe generar createdAt automáticamente', () => {
      const offer = new Offer(validProps);
      expect(offer.createdAt).toBeInstanceOf(Date);
    });

    it('debe aceptar porcentaje de descuento válido', () => {
      const offer = new Offer({
        ...validProps,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 50,
        discountAmount: undefined,
      });
      expect(offer.discountPercentage).toBe(50);
    });

    it('debe aceptar mediaUrl opcional', () => {
      const offer = new Offer({ ...validProps, mediaUrl: '/uploads/test.jpg' });
      expect(offer.mediaUrl).toBe('/uploads/test.jpg');
    });

    it('debe aceptar oferta sin mediaUrl', () => {
      const offer = new Offer(validProps);
      expect(offer.mediaUrl).toBeUndefined();
    });
  });

  describe('Validación de invariantes', () => {
    it('debe rechazar nombre vacío', () => {
      expect(() => new Offer({ ...validProps, name: '' }))
        .toThrow('El nombre de la oferta es obligatorio');
    });

    it('debe rechazar nombre solo con espacios', () => {
      expect(() => new Offer({ ...validProps, name: '   ' }))
        .toThrow('El nombre de la oferta es obligatorio');
    });

    it('debe rechazar descripción vacía', () => {
      expect(() => new Offer({ ...validProps, description: '' }))
        .toThrow('La descripción de la oferta es obligatoria');
    });

    it('debe rechazar precio negativo', () => {
      expect(() => new Offer({ ...validProps, price: -10 }))
        .toThrow('El precio no puede ser negativo');
    });

    it('debe aceptar precio cero', () => {
      const offer = new Offer({ ...validProps, price: 0, discountAmount: 0 });
      expect(offer.price).toBe(0);
    });

    it('debe rechazar fecha de fin anterior a fecha de inicio', () => {
      expect(() => new Offer({
        ...validProps,
        startDate: new Date('2026-07-31'),
        endDate: new Date('2026-07-01'),
      })).toThrow('La fecha de fin debe ser posterior a la fecha de inicio');
    });

    it('debe rechazar fecha de fin igual a fecha de inicio', () => {
      const sameDate = new Date('2026-07-15');
      expect(() => new Offer({
        ...validProps,
        startDate: sameDate,
        endDate: sameDate,
      })).toThrow('La fecha de fin debe ser posterior a la fecha de inicio');
    });

    it('debe rechazar descuento en dinero mayor al precio', () => {
      expect(() => new Offer({
        ...validProps,
        price: 50,
        discountAmount: 100,
      })).toThrow('La cantidad de descuento no puede ser mayor al precio');
    });

    it('debe rechazar descuento en dinero negativo', () => {
      expect(() => new Offer({
        ...validProps,
        discountAmount: -5,
      })).toThrow('La cantidad de descuento no puede ser negativa');
    });

    it('debe rechazar porcentaje de descuento mayor a 100', () => {
      expect(() => new Offer({
        ...validProps,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 150,
      })).toThrow('El porcentaje de descuento debe estar entre 0 y 100');
    });

    it('debe rechazar porcentaje de descuento negativo', () => {
      expect(() => new Offer({
        ...validProps,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: -10,
      })).toThrow('El porcentaje de descuento debe estar entre 0 y 100');
    });

    it('debe aceptar porcentaje de descuento en el límite (0)', () => {
      const offer = new Offer({
        ...validProps,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 0,
      });
      expect(offer.discountPercentage).toBe(0);
    });

    it('debe aceptar porcentaje de descuento en el límite (100)', () => {
      const offer = new Offer({
        ...validProps,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 100,
      });
      expect(offer.discountPercentage).toBe(100);
    });
  });
});
