import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { offerFormSchema, OfferFormData } from './OfferFormSchema';
import { Alert } from 'react-native';
import { Offer } from '../../domain/models/Offer';
import { IOffersRepository } from '../../domain/repositories/IOffersRepository';
import { calculateFinalPrice, calculateSavings, formatCurrency } from '../../domain/utils/offerCalculations';

// --- Input formatting utilities (presentation logic) ---

export const formatCurrencyInput = (val: unknown): string => {
  if (val === undefined || val === null || val === '') return '';
  const text = String(val).replace(/[^0-9.]/g, '');
  const parts = text.split('.');
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.length > 1 ? `${integerPart}.${parts[1]}` : integerPart;
};

export const parseCurrencyInput = (text: string): string => {
  const cleaned = text.replace(/,/g, '');
  const parts = cleaned.split('.');
  if (parts.length > 2) return parts[0] + '.' + parts.slice(1).join('');
  return cleaned;
};

export const handleBlurCurrency = (
  val: unknown,
  onChange: (val: string) => void,
  onBlur: () => void,
): void => {
  if (val !== undefined && val !== null && val !== '') {
    const num = Number(String(val).replace(/,/g, ''));
    if (!isNaN(num)) {
      onChange(num.toFixed(2));
    }
  }
  onBlur();
};

// --- ViewModel ---

export const useOfferFormViewModel = (repository: IOffersRepository) => {
  const [isLoading, setIsLoading] = useState(false);
  
  const form = useForm<OfferFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(offerFormSchema) as any,
    defaultValues: {
      name: '',
      description: '',
      price: undefined,
      offerType: 'MONEY_DISCOUNT',
      discountAmount: undefined,
      discountPercentage: undefined,
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
      media: undefined,
    },
    mode: 'onChange',
  });

  const { watch } = form;
  const offerType = watch('offerType');
  const price = watch('price') || 0;
  const discountAmount = watch('discountAmount') || 0;
  const discountPercentage = watch('discountPercentage') || 0;
  const startDate = watch('startDate');
  const endDate = watch('endDate');

  // Computed values using shared domain utilities
  const priceData = {
    price: parseFloat(String(price)),
    offerType,
    discountAmount: parseFloat(String(discountAmount)),
    discountPercentage: parseFloat(String(discountPercentage)),
  };

  const finalPrice = formatCurrency(calculateFinalPrice(priceData));
  const savings = formatCurrency(calculateSavings(priceData));
  const originalPriceStr = formatCurrency(parseFloat(String(price) || '0'));

  const formatDateRange = () => {
    if (!startDate || !endDate) return '4 jul - 5 jul';
    const s = startDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    const e = endDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    return `${s} - ${e}`;
  };

  const onSubmit = async (data: OfferFormData) => {
    try {
      setIsLoading(true);
      await repository.createOffer({
        ...data,
        price: Number(data.price),
      } as Offer);
      Alert.alert('Éxito', 'Oferta creada correctamente');
      form.reset();
    } catch {
      Alert.alert('Error', 'Hubo un problema al crear la oferta');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    isLoading,
    onSubmit: form.handleSubmit(onSubmit),
    computed: {
      offerName: watch('name') || 'Nombre de la oferta',
      finalPrice,
      savings,
      originalPriceStr,
      dateRangeStr: formatDateRange(),
      offerType,
    },
    formatters: {
      formatCurrencyInput,
      parseCurrencyInput,
      handleBlurCurrency,
    },
  };
};
