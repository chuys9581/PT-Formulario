import { CreateOfferUseCase } from './create-offer.use-case';
import type { IOfferRepository } from '../domain/offer.repository';
import type { ILogger } from '../domain/logger.interface';
import type { IMediaFile } from '../domain/media-file.interface';
import { CreateOfferDto } from '../dto/create-offer.dto';

describe('CreateOfferUseCase', () => {
  let useCase: CreateOfferUseCase;
  let mockRepository: jest.Mocked<IOfferRepository>;
  let mockLogger: jest.Mocked<ILogger>;

  const validDto: CreateOfferDto = {
    name: 'Promo Test',
    description: 'Una prueba de oferta',
    price: 200,
    offerType: 'MONEY_DISCOUNT',
    discountAmount: 50,
    startDate: new Date('2026-07-01'),
    endDate: new Date('2026-07-31'),
  };

  beforeEach(() => {
    mockRepository = {
      create: jest.fn().mockImplementation((offer) => Promise.resolve(offer)),
      findAll: jest.fn().mockResolvedValue([]),
    };
    mockLogger = {
      log: jest.fn(),
      error: jest.fn(),
      warn: jest.fn(),
    };
    useCase = new CreateOfferUseCase(mockRepository, mockLogger);
  });

  it('debe crear una oferta con datos válidos', async () => {
    const result = await useCase.execute(validDto);

    expect(result).toBeDefined();
    expect(result.name).toBe('Promo Test');
    expect(result.price).toBe(200);
    expect(result.offerType).toBe('MONEY_DISCOUNT');
    expect(result.discountAmount).toBe(50);
    expect(result.id).toBeDefined();
  });

  it('debe llamar al repositorio exactamente una vez', async () => {
    await useCase.execute(validDto);

    expect(mockRepository.create).toHaveBeenCalledTimes(1);
  });

  it('debe loggear la creación de la oferta', async () => {
    await useCase.execute(validDto);

    expect(mockLogger.log).toHaveBeenCalledWith(
      expect.stringContaining('Promo Test'),
    );
    expect(mockLogger.log).toHaveBeenCalledWith(
      expect.stringContaining('exitosamente'),
    );
  });

  it('debe asignar mediaUrl cuando se proporciona un archivo', async () => {
    const mediaFile: IMediaFile = {
      filename: 'abc123.jpg',
      originalname: 'foto.jpg',
      mimetype: 'image/jpeg',
      path: '/uploads/abc123.jpg',
      size: 1024,
    };

    const result = await useCase.execute(validDto, mediaFile);

    expect(result.mediaUrl).toBe('/uploads/abc123.jpg');
  });

  it('debe no asignar mediaUrl cuando no hay archivo', async () => {
    const result = await useCase.execute(validDto);

    expect(result.mediaUrl).toBeUndefined();
  });

  it('debe crear oferta con tipo porcentaje', async () => {
    const percentDto: CreateOfferDto = {
      ...validDto,
      offerType: 'PERCENTAGE_DISCOUNT',
      discountPercentage: 25,
      discountAmount: undefined,
    };

    const result = await useCase.execute(percentDto);

    expect(result.offerType).toBe('PERCENTAGE_DISCOUNT');
    expect(result.discountPercentage).toBe(25);
  });

  it('debe propagar errores del repositorio', async () => {
    mockRepository.create.mockRejectedValueOnce(new Error('DB error'));

    await expect(useCase.execute(validDto)).rejects.toThrow('DB error');
  });

  it('debe propagar errores de validación de la entidad', async () => {
    const invalidDto: CreateOfferDto = {
      ...validDto,
      price: -100,
    };

    await expect(useCase.execute(invalidDto)).rejects.toThrow('negativo');
  });
});
