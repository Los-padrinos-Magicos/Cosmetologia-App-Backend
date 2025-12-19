import { Module } from '@nestjs/common';
import { ProductoModule } from './modules/product/product.module';
import { ProductService } from './modules/product/services/product.service';

@Module({
  imports: [ProductoModule],
  providers: [ProductService],
})
export class AppModule {}
