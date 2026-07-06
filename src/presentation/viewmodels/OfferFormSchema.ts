import { z } from 'zod';
import { OFFER_TYPES } from '../../domain/models/Offer';

export const offerFormSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  description: z.string().min(1, 'La descripción es obligatoria'),
  price: z.preprocess((val) => (val === '' || val === undefined ? undefined : Number(val)), z.number({ message: 'El precio es obligatorio y debe ser numérico' }).min(0, 'El precio no puede ser negativo')),
  offerType: z.enum(OFFER_TYPES, { message: 'Tipo de oferta inválido' }),
  discountAmount: z.preprocess((val) => (val === '' || val === undefined ? undefined : Number(val)), z.number({ message: 'Debe ser un número' }).min(0, 'No puede ser negativo').optional()),
  discountPercentage: z.preprocess((val) => (val === '' || val === undefined ? undefined : Number(val)), z.number({ message: 'Debe ser un número' }).min(0, 'No puede ser negativo').max(100, 'Máximo 100%').optional()),
  startDate: z.date({ message: 'La fecha de inicio es obligatoria' }),
  endDate: z.date({ message: 'La fecha de fin es obligatoria' }),
  media: z.object({
    uri: z.string(),
    type: z.enum(['image', 'video']),
    name: z.string(),
    mimeType: z.string(),
  }).optional(),
}).superRefine((data, ctx) => {
  if (data.offerType === 'MONEY_DISCOUNT') {
    if (data.discountAmount === undefined || isNaN(data.discountAmount)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Debe ingresar la cantidad a descontar',
        path: ['discountAmount'],
      });
    } else if (data.price !== undefined && data.discountAmount > data.price) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'El descuento no puede ser mayor al precio original',
        path: ['discountAmount'],
      });
    }
  }
  if (data.offerType === 'PERCENTAGE_DISCOUNT' && (data.discountPercentage === undefined || isNaN(data.discountPercentage))) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Debe ingresar el porcentaje de descuento',
      path: ['discountPercentage'],
    });
  }
  if (data.startDate >= data.endDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'La fecha final debe ser posterior a la de inicio',
      path: ['endDate'],
    });
  }
  if (!data.media) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Debe adjuntar una imagen o video',
      path: ['media'],
    });
  }
});

export type OfferFormData = z.infer<typeof offerFormSchema>;
