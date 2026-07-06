import { Offer } from '../domain/offer.entity';
import type { IOfferRepository } from '../domain/offer.repository';
import type { IMediaFile } from '../domain/media-file.interface';
import type { ILogger } from '../domain/logger.interface';
import { CreateOfferDto } from '../dto/create-offer.dto';

/**
 * Application use case — framework-agnostic.
 * Dependencies are injected via constructor (no NestJS decorators).
 */
export class CreateOfferUseCase {
  constructor(
    private readonly offerRepository: IOfferRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(createOfferDto: CreateOfferDto, mediaFile?: IMediaFile): Promise<Offer> {
    this.logger.log(`Creando nueva oferta: ${createOfferDto.name}`);
    
    const mediaUrl = mediaFile ? `/uploads/${mediaFile.filename}` : undefined;

    const offer = new Offer({
      ...createOfferDto,
      mediaUrl,
    });

    const savedOffer = await this.offerRepository.create(offer);
    
    this.logger.log(`Oferta creada exitosamente con ID: ${savedOffer.id}`);
    
    return savedOffer;
  }
}
