package com.newcom.estoque.service;

import com.newcom.estoque.entity.Produto;
import com.newcom.estoque.repository.IProdutoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProdutoService {
    private final IProdutoRepository produtoRepository;
    public ProdutoService(IProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public Produto cadastrarProduto(Produto produto) {
        Optional<Produto> produtoExistente = produtoRepository.findById(produto.getId());
        if (produtoExistente.isPresent()) {
            throw new IllegalArgumentException("Produto já cadastrado.");
        }
        return produtoRepository.save(produto);
    }

    public List<Produto> buscarProdutos() {
        return produtoRepository.findAll();
    }

    public Produto buscarProdutoPorId(Long id) {
        return produtoRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Produto não encontrado."));
    }

    public Produto atualizarProduto(Long id, Produto produto) {
        Produto produtoExistente = produtoRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Produto não encontrado."));
        produtoExistente.setCodigoBarra(produto.getCodigoBarra());
        produtoExistente.setNomeProduto(produto.getNomeProduto());
        produtoExistente.setCategoria(produto.getCategoria());
        produtoExistente.setUnidade(produto.getUnidade());
        produtoExistente.setEstoqueMinimo(produto.getEstoqueMinimo());
        produtoExistente.setQuantidadeSaldo(produto.getQuantidadeSaldo());
        produtoExistente.setCustoMedio(produto.getCustoMedio());
        produtoExistente.setValorSaldo(produto.getValorSaldo());
        produtoExistente.setValorUltimoCusto(produto.getValorUltimoCusto());
        produtoExistente.setPrecoVenda(produto.getPrecoVenda());
        produtoExistente.setValorTotalVenda(produto.getValorTotalVenda());
        return produtoRepository.save(produtoExistente);
    }

    public void deletarProduto(Long id) {
        produtoRepository.deleteById(id);
    }
}
