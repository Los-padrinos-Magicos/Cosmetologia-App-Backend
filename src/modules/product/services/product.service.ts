import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from '../models/product.model';
import { Repository, DeleteResult } from 'typeorm';
import { ProductDto } from '../dtos/product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}
  getProductById(id: string) {
    return this.productRepository.findOneBy({ id });
  }
  getProducts() {
    return this.productRepository.find();
  }
  deleteProduct(id: string): Promise<DeleteResult> {
    return this.productRepository.delete(id);
  }
  updateProduct(id: string, body: ProductDto) {
    return this.productRepository.update(id, body);
  }
  createProduct(body: ProductDto) {
    const product = this.productRepository.create(body);
    return this.productRepository.save(product);
  }
}
