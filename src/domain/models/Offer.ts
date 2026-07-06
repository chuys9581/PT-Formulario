export const OFFER_TYPES = ['MONEY_DISCOUNT', 'PERCENTAGE_DISCOUNT'] as const;
export type OfferType = typeof OFFER_TYPES[number];

export interface Offer {
  id?: string;
  name: string;
  description: string;
  price: number;
  offerType: OfferType;
  discountAmount?: number;
  discountPercentage?: number;
  startDate: Date;
  endDate: Date;
  media?: {
    uri: string;
    type: 'image' | 'video';
    name: string;
    mimeType: string;
  };
}
