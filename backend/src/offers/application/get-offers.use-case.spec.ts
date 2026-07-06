import { GetOffersUseCase } from './get-offers.use-case';
import type { IOfferRepository } from '../domain/offer.repository';
import { Offer } from '../domain/offer.entity';

describe('GetOffersUseCase', () => {
  let useCase: GetOffersUseCase;
  let mockRepository: jest.Mocked<IOfferRepository>;

  beforeEach(() => {
    mockRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
    };
    useCase = new GetOffersUseCase(mockRepository);
  });

  it('debe retornar una lista vacía cuando no hay ofertas', async () => {
    mockRepository.findAll.mockResolvedValueOnce([]);

    const result = await useCase.execute();

    expect(result).toEqual([]);
    expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
  });

  it('debe retornar todas las ofertas del repositorio', async () => {
    const offers = [
      new Offer({
        name: 'Oferta 1',
        description: 'Desc 1',
        price: 100,
        offerType: 'MONEY_DISCOUNT',
        discountAmount: 10,
        startDate: new Date('2026-07-01'),
        endDate: new Date('2026-07-31'),
      }),
      new Offer({
        name: 'Oferta 2',
        description: 'Desc 2',
        price: 200,
        offerType: 'PERCENTAGE_DISCOUNT',
        discountPercentage: 15,
        startDate: new Date('2026-08-01'),
        endDate: new Date('2026-08-31'),
      }),
    ];

    mockRepository.findAll.mockResolvedValueOnce(offers);

    const result = await useCase.execute();

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Oferta 1');
    expect(result[1].name).toBe('Oferta 2');
  });

  it('debe propagar errores del repositorio', async () => {
    mockRepository.findAll.mockRejectedValueOnce(new Error('Connection lost'));

    await expect(useCase.execute()).rejects.toThrow('Connection lost');
  });
});
