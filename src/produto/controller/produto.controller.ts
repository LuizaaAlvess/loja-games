import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProdutoService } from '../service/produto.service';
import { Produto } from '../entities/produto.entity';

@Controller('/produtos')
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  @Get()
  findAll(): Promise<Produto[]> {
    return this.produtoService.findAll();
  }

  @Get('/:id')
  findById(@Param('id') id: number): Promise<Produto | null> {
    return this.produtoService.findById(id);
  }

  @Post()
  create(@Body() produto: Produto): Promise<Produto> {
    return this.produtoService.save(produto);
  }

  @Put()
  update(@Body() produto: Produto): Promise<Produto> {
    return this.produtoService.save(produto);
  }

  @Delete('/:id')
  delete(@Param('id') id: number): Promise<void> {
    return this.produtoService.delete(id);
  }
}
