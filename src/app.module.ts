import { Module } from '@nestjs/common';
import { ProductoModule } from './producto/producto.module';
import { CategoriaModule } from './categoria/categoria.module';

@Module({
  imports: [ProductoModule, CategoriaModule],
})
export class AppModule {}
