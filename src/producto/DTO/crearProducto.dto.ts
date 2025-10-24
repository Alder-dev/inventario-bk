import {
  IsString,
  IsNumber,
  IsInt,
  IsPositive,
  IsNotEmpty,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CrearProductoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsPositive({ message: 'El precio debe ser positivo' })
  @Type(() => Number)
  precio: number;

  @IsNumber({}, { message: 'El valor debe ser un número' })
  @IsPositive({ message: 'El valor debe ser positivo' })
  @Type(() => Number)
  valor: number;

  @IsInt({ message: 'El stock debe ser un número entero' })
  @Min(0, { message: 'El stock no puede ser negativo' })
  @Type(() => Number)
  stock: number;

  @IsInt({ message: 'El ID de categoría debe ser un número entero' })
  @IsPositive({ message: 'El ID de categoría debe ser positivo' })
  @Type(() => Number)
  categoriaId: number;
}
