import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  findAll(): Promise<Categoria[]> {
    return this.categoriaRepository.find({ relations: ['produtos'] });
  }

  findById(id: number): Promise<Categoria | null> {
    return this.categoriaRepository.findOne({
      where: { id },
      relations: ['produtos'],
    });
  }

  save(categoria: Categoria): Promise<Categoria> {
    return this.categoriaRepository.save(categoria);
  }

  async delete(id: number): Promise<void> {
    await this.categoriaRepository.delete(id);
  }
}
