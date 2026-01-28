import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CategoriaService } from '../service/categoria.service';
import { Categoria } from '../entities/categoria.entity';

@Controller('/categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Get()
  findAll(): Promise<Categoria[]> {
    return this.categoriaService.findAll();
  }

  @Get('/:id')
  findById(@Param('id') id: number): Promise<Categoria | null> {
    return this.categoriaService.findById(id);
  }

  @Post()
  create(@Body() categoria: Categoria): Promise<Categoria> {
    return this.categoriaService.save(categoria);
  }

  @Put()
  update(@Body() categoria: Categoria): Promise<Categoria> {
    return this.categoriaService.save(categoria);
  }

  @Delete('/:id')
  delete(@Param('id') id: number): Promise<void> {
    return this.categoriaService.delete(id);
  }
}
