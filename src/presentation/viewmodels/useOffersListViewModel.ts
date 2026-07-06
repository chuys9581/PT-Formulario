import { useState, useEffect, useCallback } from 'react';
import { IOffersRepository } from '../../domain/repositories/IOffersRepository';
import { OfferResponse } from '../../domain/models/OfferResponse';
import { calculateFinalPrice, calculateSavings, formatCurrency } from '../../domain/utils/offerCalculations';

export interface OfferListItem {
  id: string;
  name: string;
  finalPrice: string;
  originalPrice: string;
  savings: string;
  dateRange: string;
}

const formatDateRange = (start: string, end: string): string => {
  if (!start || !end) return '';
  const s = new Date(start).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  const e = new Date(end).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  return `${s} - ${e}`;
};

const mapToListItem = (offer: OfferResponse): OfferListItem => {
  const priceData = {
    price: offer.price,
    offerType: offer.offerType,
    discountAmount: offer.discountAmount,
    discountPercentage: offer.discountPercentage,
  };

  return {
    id: offer.id,
    name: offer.name,
    finalPrice: formatCurrency(calculateFinalPrice(priceData)),
    originalPrice: formatCurrency(parseFloat(String(offer.price))),
    savings: formatCurrency(calculateSavings(priceData)),
    dateRange: formatDateRange(offer.startDate, offer.endDate),
  };
};

export const useOffersListViewModel = (repository: IOffersRepository) => {
  const [offers, setOffers] = useState<OfferListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOffers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await repository.getOffers();
      setOffers(data.map(mapToListItem));
    } catch (e) {
      console.error('Error fetching offers:', e);
    } finally {
      setLoading(false);
    }
  }, [repository]);

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  return {
    offers,
    loading,
    refresh: fetchOffers,
  };
};
