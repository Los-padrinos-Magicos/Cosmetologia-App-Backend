import { Module } from '@nestjs/common';
import { ProductoModule } from './modules/product/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: process.env.DB_TYPE as 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      retryAttempts: Number(process.env.DB_RETRY_ATTEMPTS),
      retryDelay: Number(process.env.DB_RETRY_DELAY),
      autoLoadEntities: true,
      ssl:
        process.env.DB_SSL == 'true'
          ? {
              rejectUnauthorized:
                process.env.DB_SSL_REJECT_UNAUTHORIZED == 'true',
            }
          : false,
      synchronize: process.env.DB_SYNCHRONIZE == 'true',
    }),
    ProductoModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  constructor() {
    console.log(process.env.DB_HOST);
    console.log(process.env.DB_USERNAME);
  }
}
