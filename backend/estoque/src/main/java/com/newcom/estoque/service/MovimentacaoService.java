package com.newcom.estoque.service;

import com.newcom.estoque.dto.EntradaRequest;
import com.newcom.estoque.dto.MovimentacaoResponse;
import com.newcom.estoque.entity.*;
import com.newcom.estoque.repository.IMovimentacaoRepository;
import com.newcom.estoque.repository.IProdutoRepository;
import com.newcom.estoque.repository.IUsuarioRepository;
import com.newcom.estoque.dto.SaidaRequest;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class MovimentacaoService {
    private final IMovimentacaoRepository movimentacaoRepository;
    private final IProdutoRepository produtoRepository;
    private final IUsuarioRepository usuarioRepository;

    public MovimentacaoService(IMovimentacaoRepository movimentacaoRepository, IProdutoRepository produtoRepository, IUsuarioRepository usuarioRepository) {
        this.movimentacaoRepository = movimentacaoRepository;
        this.produtoRepository = produtoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional
    public MovimentacaoResponse registrarEntrada(EntradaRequest request, String emailUsuario) {
        Produto produto = produtoRepository.findById(request.produtoId()).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Produto não encontrado."
                ));

        Usuario usuario = usuarioRepository.findByEmail(emailUsuario).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Usuário não encontrado."
                ));

        BigDecimal saldoAnterior = produto.getQuantidadeSaldo();

        BigDecimal saldoPosterior = saldoAnterior.add(request.quantidade());

        BigDecimal valorEntrada = request.quantidade().multiply(request.valorUnitario());

        BigDecimal novoValorSaldo = produto.getValorSaldo().add(valorEntrada);

        BigDecimal novoCustoMedio = novoValorSaldo.divide(saldoPosterior, 4, RoundingMode.HALF_UP);

        produto.setQuantidadeSaldo(saldoPosterior);
        produto.setCustoMedio(novoCustoMedio);
        produto.setValorSaldo(novoValorSaldo);

        produto.setValorUltimoCusto(request.valorUnitario());

        produto.setSaldoValorUltimoCusto(saldoPosterior.multiply(request.valorUnitario()));

        produto.setValorTotalVenda(saldoPosterior.multiply(produto.getPrecoVenda()));

        produtoRepository.save(produto);

        Movimentacao movimentacao = new Movimentacao();

        movimentacao.setProduto(produto);
        movimentacao.setUsuario(usuario);
        movimentacao.setTipo(TipoMovimentacao.ENTRADA);
        movimentacao.setQuantidade(request.quantidade());
        movimentacao.setValorUnitario(request.valorUnitario());
        movimentacao.setValorTotal(valorEntrada);
        movimentacao.setSaldoAnterior(saldoAnterior);
        movimentacao.setSaldoPosterior(saldoPosterior);
        movimentacao.setDataMovimentacao(LocalDateTime.now());
        movimentacao.setObservacao(request.observacao());

        return converterResponse(movimentacaoRepository.save(movimentacao));
    }

    @Transactional(readOnly = true)
    public List<MovimentacaoResponse> listarEntradas() {
        return movimentacaoRepository.findByTipoOrderByDataMovimentacaoDesc(TipoMovimentacao.ENTRADA)
                .stream()
                .map(this::converterResponse)
                .toList();
    }

    @Transactional
    public MovimentacaoResponse registrarSaida(SaidaRequest request, String emailUsuario) {
        Produto produto = produtoRepository.findById(request.produtoId()).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Produto não encontrado."
                ));

        Usuario usuario = usuarioRepository.findByEmail(emailUsuario).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Usuário não encontrado."
                ));

        BigDecimal saldoAnterior = produto.getQuantidadeSaldo();

        if (request.quantidade().compareTo(saldoAnterior) > 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Saldo insuficiente em estoque.");
        }

        BigDecimal saldoPosterior = saldoAnterior.subtract(request.quantidade());

        BigDecimal valorUnitario = produto.getPrecoVenda();

        BigDecimal valorTotal = request.quantidade().multiply(valorUnitario);

        BigDecimal novoValorSaldo = produto.getValorSaldo().multiply(saldoPosterior).divide(saldoAnterior, 2, RoundingMode.HALF_UP);

        produto.setQuantidadeSaldo(saldoPosterior);
        produto.setValorSaldo(novoValorSaldo);

        if (saldoPosterior.signum() == 0) {
            produto.setCustoMedio(BigDecimal.ZERO);
        }

        produto.setSaldoValorUltimoCusto(saldoPosterior.multiply(produto.getValorUltimoCusto()));

        produto.setValorTotalVenda(saldoPosterior.multiply(produto.getPrecoVenda()));

        produtoRepository.save(produto);

        Movimentacao movimentacao = new Movimentacao();

        movimentacao.setProduto(produto);
        movimentacao.setUsuario(usuario);
        movimentacao.setTipo(TipoMovimentacao.SAIDA);
        movimentacao.setQuantidade(request.quantidade());
        movimentacao.setValorUnitario(valorUnitario);
        movimentacao.setValorTotal(valorTotal);
        movimentacao.setSaldoAnterior(saldoAnterior);
        movimentacao.setSaldoPosterior(saldoPosterior);
        movimentacao.setDataMovimentacao(LocalDateTime.now());
        movimentacao.setObservacao(request.observacao());

        return converterResponse(movimentacaoRepository.save(movimentacao));
    }

    @Transactional(readOnly = true)
    public List<MovimentacaoResponse> listarSaidas() {
        return movimentacaoRepository.findByTipoOrderByDataMovimentacaoDesc(TipoMovimentacao.SAIDA)
                .stream()
                .map(this::converterResponse)
                .toList();
    }

    private MovimentacaoResponse converterResponse(Movimentacao movimentacao) {
        return new MovimentacaoResponse(
                movimentacao.getId(),
                movimentacao.getProduto().getId(),
                movimentacao.getProduto().getNomeProduto(),
                movimentacao.getUsuario().getNome(),
                movimentacao.getTipo(),
                movimentacao.getQuantidade(),
                movimentacao.getValorUnitario(),
                movimentacao.getValorTotal(),
                movimentacao.getSaldoAnterior(),
                movimentacao.getSaldoPosterior(),
                movimentacao.getDataMovimentacao(),
                movimentacao.getObservacao()
        );
    }
}