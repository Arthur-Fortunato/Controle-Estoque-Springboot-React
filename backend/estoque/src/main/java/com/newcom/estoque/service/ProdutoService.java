package com.newcom.estoque.service;

import com.newcom.estoque.dto.ProdutoRequest;
import com.newcom.estoque.entity.Produto;
import com.newcom.estoque.entity.Categoria;
import com.newcom.estoque.repository.IProdutoRepository;
import com.newcom.estoque.repository.ICategoriaRepository;
import com.newcom.estoque.repository.IMovimentacaoRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProdutoService {
    private final IProdutoRepository produtoRepository;
    private final ICategoriaRepository categoriaRepository;
    private final IMovimentacaoRepository movimentacaoRepository;

    public ProdutoService(IProdutoRepository produtoRepository, ICategoriaRepository categoriaRepository, IMovimentacaoRepository movimentacaoRepository) {
        this.produtoRepository = produtoRepository;
        this.categoriaRepository = categoriaRepository;
        this.movimentacaoRepository = movimentacaoRepository;
    }

    @Transactional
    public Produto cadastrarProduto(ProdutoRequest request) {
        if (produtoRepository.existsByCodigoBarra(request.codigoBarra().trim())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Código de barras já cadastrado.");
        }

        Produto produto = new Produto();

        preencherDados(produto, request);

        produto.setQuantidadeSaldo(BigDecimal.ZERO);
        produto.setCustoMedio(BigDecimal.ZERO);
        produto.setValorSaldo(BigDecimal.ZERO);
        produto.setValorUltimoCusto(BigDecimal.ZERO);
        produto.setSaldoValorUltimoCusto(BigDecimal.ZERO);
        produto.setValorTotalVenda(BigDecimal.ZERO);

        return produtoRepository.save(produto);
    }

    public List<Produto> buscarProdutos() {
        return produtoRepository.findAll();
    }

    public Produto buscarProdutoPorId(Long id) {
        return produtoRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado."));
    }

    @Transactional
    public Produto atualizarProduto(Long id, ProdutoRequest request) {
        Produto produtoExistente = buscarProdutoPorId(id);

        if (produtoRepository.existsByCodigoBarraAndIdNot(request.codigoBarra().trim(), id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Código de barras já utilizado por outro produto.");
        }

        preencherDados(produtoExistente, request);

        produtoExistente.setValorTotalVenda(produtoExistente.getQuantidadeSaldo().multiply(produtoExistente.getPrecoVenda()));

        return produtoRepository.save(produtoExistente);
    }

    @Transactional
    public void deletarProduto(Long id) {
        Produto produto = buscarProdutoPorId(id);
        if (produto.getQuantidadeSaldo().compareTo(BigDecimal.ZERO) > 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Produto possui saldo em estoque.");
        }

        if (movimentacaoRepository.existsByProdutoId(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Produto possui histórico de movimentações.");
        }

        produtoRepository.delete(produto);
    }

    private void preencherDados(Produto produto, ProdutoRequest request) {
        Categoria categoria = categoriaRepository.findById(request.categoriaId()).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Categoria não encontrada."
                ));

        produto.setCodigoBarra(request.codigoBarra().trim());
        produto.setNomeProduto(request.nomeProduto().trim());
        produto.setCategoria(categoria);
        produto.setUnidade(request.unidade().trim());
        produto.setEstoqueMinimo(request.estoqueMinimo());
        produto.setPrecoVenda(request.precoVenda());
    }
}