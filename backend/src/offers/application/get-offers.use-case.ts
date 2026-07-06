import { Offer } from '../domain/offer.entity';
import type { IOfferRepository } from '../domain/offer.repository';

/**
 * Application use case — framework-agnostic.
 * Dependencies are injected via constructor (no NestJS decorators).
 */
export class GetOffersUseCase {
  constructor(
    private readonly offerRepository: IOfferRepository,
  ) {}

  async execute(): Promise<Offer[]> {
    return this.offerRepository.findAll();
  }
}
