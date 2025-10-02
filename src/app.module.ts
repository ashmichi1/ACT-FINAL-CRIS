import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { BrandsModule } from './brands/brands.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [CarsModule, BrandsModule, PrismaModule],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}
