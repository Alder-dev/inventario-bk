import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { BaseService } from 'src/base.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CrearCategoriaDto } from './DTO/crearCategoria.dto';
import { ActualizarCategoriaDto } from './DTO/actualizarCategoria.dto';
import { Categoria } from '@prisma/client';

@Injectable()
export class CategoriaService extends BaseService<Categoria> {
  constructor(private prismaService: PrismaService) {
    super(prismaService, 'categoria');
  }

  async obtenerTodos(): Promise<Categoria[]> {
    try {
      return await this.prismaService.categoria.findMany();
    } catch (error: unknown) {
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en obtenerTodos:', mensaje);
      return [];
    }
  }

  async obtenerPorId(id: number): Promise<Categoria | null> {
    try {
      const categoria = await this.prismaService.categoria.findUnique({
        where: { id },
      });

      if (!categoria) {
        throw new NotFoundException(`Categoría con id ${id} no encontrada`);
      }

      return categoria;
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en obtenerPorId:', mensaje);
      throw new NotFoundException(`Categoría con id ${id} no encontrada`);
    }
  }

  async crear(crearCategoriaDto: CrearCategoriaDto): Promise<Categoria | null> {
    try {
      const data = {
        nombre: crearCategoriaDto.nombre,
        descripcion: crearCategoriaDto.descripcion ?? null,
      };
      return await this.prismaService.categoria.create({ data });
    } catch (error: unknown) {
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en crear:', mensaje);
      return null;
    }
  }

  async actualizar(
    id: number,
    actualizarCategoriaDto: ActualizarCategoriaDto,
  ): Promise<Categoria | null> {
    try {
      const categoriaExiste = await this.prismaService.categoria.findUnique({
        where: { id },
      });

      if (!categoriaExiste) {
        throw new NotFoundException(`Categoría con id ${id} no encontrada`);
      }

      const data: Partial<Categoria> = {
        ...actualizarCategoriaDto,
        descripcion: actualizarCategoriaDto.descripcion ?? null,
      };

      return await this.prismaService.categoria.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en actualizar:', mensaje);
      return null;
    }
  }

  async eliminar(id: number): Promise<Categoria | null> {
    try {
      const categoriaExiste = await this.prismaService.categoria.findUnique({
        where: { id },
      });

      if (!categoriaExiste) {
        throw new NotFoundException(`Categoría con id ${id} no encontrada`);
      }

      const productosAsociados = await this.prismaService.producto.count({
        where: { categoriaId: id },
      });

      if (productosAsociados > 0) {
        throw new BadRequestException(
          `No se puede eliminar la categoría con id ${id} porque tiene ${productosAsociados} producto(s) asociados`,
        );
      }

      return await this.prismaService.categoria.delete({
        where: { id },
      });
    } catch (error: unknown) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      if (error instanceof BadRequestException) {
        throw error;
      }
      const mensaje = error instanceof Error ? error.message : String(error);
      console.error('Error en eliminar:', mensaje);
      return null;
    }
  }
}
