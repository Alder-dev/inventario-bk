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
import { ProductoService } from './producto.service';
import { CrearProductoDto } from './DTO/crearProducto.dto';
import { ActualizarProductoDto } from './DTO/actualizarProducto.dto';

@Controller('productos')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get()
  obtenerTodos() {
    return this.productoService.obtenerTodos();
  }

  @Get(':id')
  obtenerPorId(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.obtenerPorId(id);
  }

  @Post()
  crear(@Body() crearProductoDto: CrearProductoDto) {
    return this.productoService.crear(crearProductoDto);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() actualizarProductoDto: ActualizarProductoDto,
  ) {
    return this.productoService.actualizar(id, actualizarProductoDto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.eliminar(id);
  }
}
