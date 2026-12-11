package com.newcom.estoque.service;

import com.newcom.estoque.dto.CategoriaQuantidadeResponse;
import com.newcom.estoque.dto.DashboardResponse;
import com.newcom.estoque.dto.EstoqueBaixoResponse;
import com.newcom.estoque.entity.Produto;
import com.newcom.estoque.repository.IProdutoRepository;
import com.newcom.estoque.repository.ICategoriaRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
public class DashboardService {
    private final IProdutoRepository produtoRepository;
    private final ICategoriaRepository categoriaRepository;

    public DashboardService(IProdutoRepository produtoRepository, ICategoriaRepository categoriaRepository) {
        this.produtoRepository = produtoRepository;
        this.categoriaRepository = categoriaRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse buscarIndicadores() {
        List<Produto> produtos = produtoRepository.findAll();

        long totalProdutos = produtos.size();
        long totalCategorias = categoriaRepository.count();

        BigDecimal valorEstoque = BigDecimal.ZERO;

        List<EstoqueBaixoResponse> produtosEstoqueBaixo = new ArrayList<>();

        Map<String, Long> quantidadePorCategoria = new HashMap<>();

        for (Produto produto : produtos) {
            BigDecimal valorProduto = produto.getQuantidadeSaldo().multiply(produto.getCustoMedio());

            valorEstoque = valorEstoque.add(valorProduto);

            String nomeCategoria = produto.getCategoria().getNomeCategoria();

            quantidadePorCategoria.merge(nomeCategoria, 1L, Long::sum);

            BigDecimal estoqueMinimo = BigDecimal.valueOf(produto.getEstoqueMinimo());

            if (produto.getQuantidadeSaldo().compareTo(estoqueMinimo) < 0) {
                produtosEstoqueBaixo.add(new EstoqueBaixoResponse(
                                produto.getId(),
                                produto.getNomeProduto(),
                                nomeCategoria,
                                produto.getQuantidadeSaldo(),
                                produto.getEstoqueMinimo()
                        )
                );
            }
        }

        List<CategoriaQuantidadeResponse> produtosPorCategoria = new ArrayList<>();

        for (Map.Entry<String, Long> categoria : quantidadePorCategoria.entrySet()) {
            produtosPorCategoria.add(new CategoriaQuantidadeResponse(
                            categoria.getKey(),
                            categoria.getValue()
                    )
            );
        }

        return new DashboardResponse(
                totalProdutos,
                valorEstoque,
                produtosEstoqueBaixo.size(),
                totalCategorias,
                produtosPorCategoria,
                produtosEstoqueBaixo
        );
    }
}