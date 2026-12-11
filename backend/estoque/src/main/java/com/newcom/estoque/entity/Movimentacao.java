package com.newcom.estoque.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "movimentacoes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Movimentacao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "produto_id", nullable = false)
    @NotNull
    private Produto produto;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    @NotNull
    private Usuario usuario;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @NotNull
    private TipoMovimentacao tipo;

    @NotNull
    @Positive
    private BigDecimal quantidade;

    @NotNull
    @PositiveOrZero
    private BigDecimal valorUnitario;

    @NotNull
    @PositiveOrZero
    private BigDecimal valorTotal;

    @NotNull
    @PositiveOrZero
    private BigDecimal saldoAnterior;

    @NotNull
    @PositiveOrZero
    private BigDecimal saldoPosterior;

    @NotNull
    private LocalDateTime dataMovimentacao;

    private String observacao;
}