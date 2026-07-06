import { Injectable } from '@nestjs/common';
import { Offer } from '../domain/offer.entity';
import { IOfferRepository } from '../domain/offer.repository';

@Injectable()
export class InMemoryOfferRepository implements IOfferRepository {
  private offers: Offer[] = [];

  async create(offer: Offer): Promise<Offer> {
    this.offers.push(offer);
    return offer;
  }

  async findAll(): Promise<Offer[]> {
    return this.offers;
  }
}
