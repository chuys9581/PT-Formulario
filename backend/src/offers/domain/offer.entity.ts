export type OfferType = 'MONEY_DISCOUNT' | 'PERCENTAGE_DISCOUNT';

export interface OfferProps {
  id?: string;
  name: string;
  description: string;
  price: number;
  offerType: OfferType;
  discountAmount?: number;
  discountPercentage?: number;
  startDate: Date;
  endDate: Date;
  mediaUrl?: string;
  createdAt?: Date;
}

/**
 * Domain entity with self-validating invariants.
 * Rejects invalid state at construction time.
 */
export class Offer {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: number;
  readonly offerType: OfferType;
  readonly discountAmount?: number;
  readonly discountPercentage?: number;
  readonly startDate: Date;
  readonly endDate: Date;
  readonly mediaUrl?: string;
  readonly createdAt: Date;

  constructor(props: OfferProps) {
    this.id = props.id || crypto.randomUUID();
    this.name = props.name;
    this.description = props.description;
    this.price = props.price;
    this.offerType = props.offerType;
    this.discountAmount = props.discountAmount;
    this.discountPercentage = props.discountPercentage;
    this.startDate = props.startDate instanceof Date ? props.startDate : new Date(props.startDate);
    this.endDate = props.endDate instanceof Date ? props.endDate : new Date(props.endDate);
    this.mediaUrl = props.mediaUrl;
    this.createdAt = props.createdAt || new Date();

    this.validateInvariants();
  }

  private validateInvariants(): void {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('El nombre de la oferta es obligatorio');
    }

    if (!this.description || this.description.trim().length === 0) {
      throw new Error('La descripción de la oferta es obligatoria');
    }

    if (this.price < 0) {
      throw new Error('El precio no puede ser negativo');
    }

    if (this.endDate <= this.startDate) {
      throw new Error('La fecha de fin debe ser posterior a la fecha de inicio');
    }

    if (this.offerType === 'MONEY_DISCOUNT' && this.discountAmount !== undefined) {
      if (this.discountAmount < 0) {
        throw new Error('La cantidad de descuento no puede ser negativa');
      }
      if (this.discountAmount > this.price) {
        throw new Error('La cantidad de descuento no puede ser mayor al precio');
      }
    }

    if (this.offerType === 'PERCENTAGE_DISCOUNT' && this.discountPercentage !== undefined) {
      if (this.discountPercentage < 0 || this.discountPercentage > 100) {
        throw new Error('El porcentaje de descuento debe estar entre 0 y 100');
      }
    }
  }
}
