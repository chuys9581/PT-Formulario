import axios from 'axios';
import { Platform } from 'react-native';
import { Offer } from '../../domain/models/Offer';
import { OfferResponse } from '../../domain/models/OfferResponse';
import { IOffersRepository } from '../../domain/repositories/IOffersRepository';

// Use localhost for iOS simulator, 10.0.2.2 for Android emulator
const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000/api' : 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const OffersApi: IOffersRepository = {
  async createOffer(offerData: Offer): Promise<void> {
    const formData = new FormData();
    formData.append('name', offerData.name);
    formData.append('description', offerData.description);
    formData.append('price', offerData.price.toString());
    formData.append('offerType', offerData.offerType);
    if (offerData.discountAmount !== undefined) {
      formData.append('discountAmount', offerData.discountAmount.toString());
    }
    if (offerData.discountPercentage !== undefined) {
      formData.append('discountPercentage', offerData.discountPercentage.toString());
    }
    formData.append('startDate', offerData.startDate.toISOString());
    formData.append('endDate', offerData.endDate.toISOString());

    if (offerData.media) {
      formData.append('media', {
        uri: offerData.media.uri,
        name: offerData.media.name,
        type: offerData.media.mimeType,
      } as any);
    }

    try {
      const response = await apiClient.post('/offers', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Offer created:', response.data);
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: unknown }; message?: string };
      console.error('Error creating offer:', axiosError.response?.data || axiosError.message);
      throw error;
    }
  },
  async getOffers(): Promise<OfferResponse[]> {
    try {
      const response = await apiClient.get<OfferResponse[]>('/offers');
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: unknown }; message?: string };
      console.error('Error fetching offers:', axiosError.response?.data || axiosError.message);
      throw error;
    }
  },
};
