import { Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { ProductService } from '../services/product.service';

@Controller('api/v1/products')
export class ProductoController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  getProductos() {
    return this.productService.getProducts();
  }

  @Post()
  createProduct(): string {
    return 'Implementando Creacion de Productos';
  }

  @Put()
  updateProduct(): string {
    return 'Implementando Actualizacion de Productos';
  }

  @Delete()
  deleteProduct(): string {
    return 'Implementando Eliminacion de Productos';
  }
}
