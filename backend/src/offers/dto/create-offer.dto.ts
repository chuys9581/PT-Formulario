import { IsString, IsNotEmpty, IsNumber, Min, Max, IsIn, ValidateIf, IsDate, MinDate } from 'class-validator';
import { Type } from 'class-transformer';

export const OFFER_TYPES = ['MONEY_DISCOUNT', 'PERCENTAGE_DISCOUNT'] as const;
export type OfferType = typeof OFFER_TYPES[number];

export class CreateOfferDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'La descripción es obligatoria' })
  description: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un número válido' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @IsString()
  @IsIn(OFFER_TYPES, { message: 'El tipo de oferta es inválido' })
  offerType: OfferType;

  @ValidateIf((o) => o.offerType === 'MONEY_DISCOUNT')
  @Type(() => Number)
  @IsNumber({}, { message: 'La cantidad a descontar debe ser un número' })
  @Min(0, { message: 'La cantidad a descontar no puede ser negativa' })
  discountAmount?: number;

  @ValidateIf((o) => o.offerType === 'PERCENTAGE_DISCOUNT')
  @Type(() => Number)
  @IsNumber({}, { message: 'El porcentaje debe ser un número' })
  @Min(0, { message: 'El porcentaje no puede ser negativo' })
  @Max(100, { message: 'El porcentaje no puede ser mayor a 100' })
  discountPercentage?: number;

  @Type(() => Date)
  @IsDate({ message: 'La fecha de inicio debe ser una fecha válida' })
  startDate: Date;

  @Type(() => Date)
  @IsDate({ message: 'La fecha de fin debe ser una fecha válida' })
  endDate: Date;
}
