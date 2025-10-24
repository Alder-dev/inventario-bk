import { PrismaService } from './prisma/prisma.service';

function manejarError<T>(error: unknown, context: string, fallback: T): T {
  const mensaje = error instanceof Error ? error.message : String(error);
  console.error(`Error en ${context}:`, mensaje);
  return fallback;
}

type PrismaDelegate<T> = {
  findMany: () => Promise<T[]>;
  findUnique: (args: { where: { id: number } }) => Promise<T | null>;
  create: (args: { data: Omit<T, 'id'> }) => Promise<T>;
  update: (args: { where: { id: number }; data: Partial<T> }) => Promise<T>;
  delete: (args: { where: { id: number } }) => Promise<T>;
};

export class BaseService<T extends { id: number }> {
  constructor(
    protected prisma: PrismaService,
    private readonly model: keyof PrismaService,
  ) {}

  private get delegate(): PrismaDelegate<T> {
    return this.prisma[this.model] as unknown as PrismaDelegate<T>;
  }

  async obtenerTodos(): Promise<T[]> {
    try {
      return await this.delegate.findMany();
    } catch (error: unknown) {
      return manejarError(error, 'obtenerTodos', []);
    }
  }

  async obtenerPorId(id: number): Promise<T | null> {
    try {
      return await this.delegate.findUnique({ where: { id } });
    } catch (error: unknown) {
      return manejarError(error, 'obtenerPorId', null);
    }
  }

  async crear(data: Omit<T, 'id'>): Promise<T | null> {
    try {
      return await this.delegate.create({ data });
    } catch (error: unknown) {
      return manejarError(error, 'crear', null);
    }
  }

  async actualizar(id: number, data: Partial<T>): Promise<T | null> {
    try {
      return await this.delegate.update({ where: { id }, data });
    } catch (error: unknown) {
      return manejarError(error, 'actualizar', null);
    }
  }

  async eliminar(id: number): Promise<T | null> {
    try {
      return await this.delegate.delete({ where: { id } });
    } catch (error: unknown) {
      return manejarError(error, 'eliminar', null);
    }
  }
}
