package com.newcom.estoque.repository;

import com.newcom.estoque.entity.Movimentacao;
import com.newcom.estoque.entity.TipoMovimentacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface IMovimentacaoRepository extends JpaRepository<Movimentacao, Long> {
    List<Movimentacao> findByTipoOrderByDataMovimentacaoDesc(TipoMovimentacao tipo);
    List<Movimentacao> findByProdutoIdOrderByDataMovimentacaoDesc(Long produtoId);
    boolean existsByProdutoId(Long produtoId);

    @Query("""
    SELECT m FROM Movimentacao m
    WHERE (:dataInicial IS NULL OR m.dataMovimentacao >= :dataInicial)
    AND (:dataFinal IS NULL OR m.dataMovimentacao < :dataFinal)
    AND (:produtoId IS NULL OR m.produto.id = :produtoId)
    AND (:categoriaId IS NULL OR m.produto.categoria.id = :categoriaId)
    AND (:tipo IS NULL OR m.tipo = :tipo)
    AND (:usuarioId IS NULL OR m.usuario.id = :usuarioId)
    ORDER BY m.dataMovimentacao DESC
    """)
    List<Movimentacao> buscarRelatorio(
            @Param("dataInicial") LocalDateTime dataInicial,
            @Param("dataFinal") LocalDateTime dataFinal,
            @Param("produtoId") Long produtoId,
            @Param("categoriaId") Long categoriaId,
            @Param("tipo") TipoMovimentacao tipo,
            @Param("usuarioId") Long usuarioId
    );

}