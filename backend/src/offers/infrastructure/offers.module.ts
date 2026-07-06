import { Module } from '@nestjs/common';
import { OffersController } from './offers.controller';
import { CreateOfferUseCase } from '../application/create-offer.use-case';
import { GetOffersUseCase } from '../application/get-offers.use-case';
import { InMemoryOfferRepository } from './in-memory-offer.repository';
import { OFFER_REPOSITORY } from '../domain/offer.repository';
import { NestLoggerAdapter } from './nest-logger.adapter';
import type { IOfferRepository } from '../domain/offer.repository';

/**
 * NestJS module that wires use cases with their infrastructure dependencies.
 * Factory providers instantiate pure use case classes manually,
 * keeping NestJS coupling confined to this infrastructure file.
 */
@Module({
  controllers: [OffersController],
  providers: [
    {
      provide: OFFER_REPOSITORY,
      useClass: InMemoryOfferRepository,
    },
    {
      provide: CreateOfferUseCase,
      useFactory: (repo: IOfferRepository) =>
        new CreateOfferUseCase(repo, new NestLoggerAdapter(CreateOfferUseCase.name)),
      inject: [OFFER_REPOSITORY],
    },
    {
      provide: GetOffersUseCase,
      useFactory: (repo: IOfferRepository) =>
        new GetOffersUseCase(repo),
      inject: [OFFER_REPOSITORY],
    },
  ],
})
export class OffersModule {}
