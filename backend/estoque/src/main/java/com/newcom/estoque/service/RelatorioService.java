package com.newcom.estoque.service;

import com.newcom.estoque.dto.MovimentacaoResponse;
import com.newcom.estoque.dto.RelatorioResponse;
import com.newcom.estoque.entity.Movimentacao;
import com.newcom.estoque.entity.TipoMovimentacao;
import com.newcom.estoque.repository.IMovimentacaoRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class RelatorioService {
    private final IMovimentacaoRepository movimentacaoRepository;

    public RelatorioService(IMovimentacaoRepository movimentacaoRepository) {
        this.movimentacaoRepository = movimentacaoRepository;
    }

    @Transactional(readOnly = true)
    public RelatorioResponse gerarRelatorio(
            LocalDate dataInicial,
            LocalDate dataFinal,
            Long produtoId,
            Long categoriaId,
            TipoMovimentacao tipo,
            Long usuarioId
    ) {
        if (dataInicial != null && dataFinal != null && dataInicial.isAfter(dataFinal)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A data inicial não pode ser posterior à data final.");
        }

        LocalDateTime inicio = dataInicial != null ? dataInicial.atStartOfDay() : null;

        LocalDateTime fim = dataFinal != null ? dataFinal.plusDays(1).atStartOfDay() : null;

        List<Movimentacao> movimentacoes = movimentacaoRepository.buscarRelatorio(
                        inicio,
                        fim,
                        produtoId,
                        categoriaId,
                        tipo,
                        usuarioId
                );

        long totalEntradas = 0;
        long totalSaidas = 0;

        BigDecimal valorTotalEntradas = BigDecimal.ZERO;
        BigDecimal valorTotalSaidas = BigDecimal.ZERO;

        for (Movimentacao movimentacao : movimentacoes) {
            if (movimentacao.getTipo() == TipoMovimentacao.ENTRADA) {
                totalEntradas++;
                valorTotalEntradas = valorTotalEntradas.add(movimentacao.getValorTotal());
            } else {
                totalSaidas++;
                valorTotalSaidas = valorTotalSaidas.add(movimentacao.getValorTotal());
            }
        }

        List<MovimentacaoResponse> movimentacoesResponse = movimentacoes.stream().map(this::converterResponse).toList();

        return new RelatorioResponse(
                (long) movimentacoes.size(),
                totalEntradas,
                totalSaidas,
                valorTotalEntradas,
                valorTotalSaidas,
                movimentacoesResponse
        );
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