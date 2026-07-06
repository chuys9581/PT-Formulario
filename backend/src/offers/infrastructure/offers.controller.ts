import { Controller, Post, Body, UseInterceptors, UploadedFile, Get } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CreateOfferUseCase } from '../application/create-offer.use-case';
import { GetOffersUseCase } from '../application/get-offers.use-case';
import { CreateOfferDto } from '../dto/create-offer.dto';
import { IMediaFile } from '../domain/media-file.interface';
import * as crypto from 'crypto';

@Controller('api/offers')
export class OffersController {
  constructor(
    private readonly createOfferUseCase: CreateOfferUseCase,
    private readonly getOffersUseCase: GetOffersUseCase,
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('media', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const randomName = crypto.randomBytes(16).toString('hex');
        cb(null, `${randomName}${extname(file.originalname)}`);
      }
    })
  }))
  create(
    @Body() createOfferDto: CreateOfferDto,
    @UploadedFile() media?: Express.Multer.File
  ) {
    // Map Express.Multer.File → IMediaFile (domain interface) at the infrastructure boundary
    const mediaFile: IMediaFile | undefined = media
      ? { filename: media.filename, originalname: media.originalname, mimetype: media.mimetype, path: media.path, size: media.size }
      : undefined;

    return this.createOfferUseCase.execute(createOfferDto, mediaFile);
  }

  @Get()
  findAll() {
    return this.getOffersUseCase.execute();
  }
}
