import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { BaseService } from 'src/base.service';
import { CrearProductoDto } from './DTO/crearProducto.dto';
import { ActualizarProductoDto } from './DTO/actualizarProducto.dto';
import { Producto } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductoService extends BaseService<Producto> {
  constructor(private prismaService: PrismaService) {
    super(prismaService, 'producto');
  }

  private async validarCategoria(categoriaId: number): Promise<void> {
    const categoriaExiste = await this.prismaService.categoria.findUnique({
      where: { id: categoriaId },
    });

    if (!categoriaExiste) {
      throw new BadRequestException(
        `La categoría con id ${categoriaId} no existe`,
      );
    }
  }

  async obtenerTodos(): Promise<any[]> {
    try {
      return await this.prismaService.producto.findMany({
        include: {
          categoria: true,
        },
      });
    } catch (error: unknown) {
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en obtenerTodos:', mensaje);
      return [];
    }
  }

  async obtenerPorId(id: number): Promise<any> {
    try {
      const producto = await this.prismaService.producto.findUnique({
        where: { id },
        include: {
          categoria: true,
        },
      });

      if (!producto) {
        throw new NotFoundException(`Producto con id ${id} no encontrado`);
      }

      return producto;
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en obtenerPorId:', mensaje);
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
  }

  async crear(crearProductoDto: CrearProductoDto): Promise<any> {
    await this.validarCategoria(crearProductoDto.categoriaId);

    return await this.prismaService.producto.create({
      data: {
        ...crearProductoDto,
        fecha_creacion: new Date(),
      },
      include: {
        categoria: true,
      },
    });
  }

  async actualizar(
    id: number,
    actualizarProductoDto: ActualizarProductoDto,
  ): Promise<any> {
    const productoExiste = await this.prismaService.producto.findUnique({
      where: { id },
    });

    if (!productoExiste) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }

    if (actualizarProductoDto.categoriaId) {
      await this.validarCategoria(actualizarProductoDto.categoriaId);
    }

    return await this.prismaService.producto.update({
      where: { id },
      data: actualizarProductoDto,
      include: {
        categoria: true,
      },
    });
  }

  async eliminar(id: number): Promise<Producto> {
    const productoExiste = await this.prismaService.producto.findUnique({
      where: { id },
    });

    if (!productoExiste) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }

    return await this.prismaService.producto.delete({
      where: { id },
    });
  }
}
