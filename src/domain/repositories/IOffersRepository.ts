import { Offer } from '../models/Offer';
import { OfferResponse } from '../models/OfferResponse';

export interface IOffersRepository {
  createOffer(offerData: Offer): Promise<void>;
  getOffers(): Promise<OfferResponse[]>;
}
