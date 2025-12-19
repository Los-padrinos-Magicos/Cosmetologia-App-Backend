import { Module } from '@nestjs/common';
import { ProductoController } from './controllers/product.controller';
import { ProductService } from './services/product.service';

@Module({
  controllers: [ProductoController],
  providers: [ProductService],
})
export class ProductoModule {}
