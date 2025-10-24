import { PartialType } from '@nestjs/mapped-types';
import { CrearCategoriaDto } from './crearCategoria.dto';

export class ActualizarCategoriaDto extends PartialType(CrearCategoriaDto) {}
