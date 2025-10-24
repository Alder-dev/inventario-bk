import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { CategoriaService } from './categoria.service';
import { CrearCategoriaDto } from './DTO/crearCategoria.dto';
import { ActualizarCategoriaDto } from './DTO/actualizarCategoria.dto';

@Controller('categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Get()
  obtenerTodos() {
    return this.categoriaService.obtenerTodos();
  }

  @Get(':id')
  obtenerPorId(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.obtenerPorId(id);
  }

  @Post()
  crear(@Body() crearCategoriaDto: CrearCategoriaDto) {
    return this.categoriaService.crear(crearCategoriaDto);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() actualizarCategoriaDto: ActualizarCategoriaDto,
  ) {
    return this.categoriaService.actualizar(id, actualizarCategoriaDto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.eliminar(id);
  }
}
