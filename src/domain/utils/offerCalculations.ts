import { OfferType } from '../models/Offer';

export interface OfferPriceData {
  price: number;
  offerType: OfferType;
  discountAmount?: number;
  discountPercentage?: number;
}

export const calculateFinalPrice = (data: OfferPriceData): number => {
  const p = parseFloat(String(data.price));
  if (isNaN(p)) return 0;

  if (data.offerType === 'MONEY_DISCOUNT') {
    const d = parseFloat(String(data.discountAmount));
    if (isNaN(d)) return p;
    return Math.max(0, p - d);
  } else {
    const d = parseFloat(String(data.discountPercentage));
    if (isNaN(d)) return p;
    return Math.max(0, p - (p * d / 100));
  }
};

export const calculateSavings = (data: OfferPriceData): number => {
  const p = parseFloat(String(data.price));
  if (isNaN(p)) return 0;
  const final = calculateFinalPrice(data);
  return Math.max(0, p - final);
};

export const formatCurrency = (num: number): string => {
  if (isNaN(num)) return '0.00';
  const parts = num.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
};
