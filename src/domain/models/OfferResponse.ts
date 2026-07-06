import { OfferType } from './Offer';

export interface OfferResponse {
  id: string;
  name: string;
  description: string;
  price: number;
  offerType: OfferType;
  discountAmount?: number;
  discountPercentage?: number;
  startDate: string;
  endDate: string;
  mediaUrl?: string;
  createdAt: string;
}
