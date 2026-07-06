import { Offer } from './offer.entity';

export const OFFER_REPOSITORY = 'OFFER_REPOSITORY';

export interface IOfferRepository {
  create(offer: Offer): Promise<Offer>;
  findAll(): Promise<Offer[]>;
}
