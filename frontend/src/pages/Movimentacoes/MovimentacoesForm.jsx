import { useState } from 'react';

import Modal from '../../components/Modal/Modal';

import { registrarMovimentacao } from '../../services/movimentacaoService';

function MovimentacaoForm({ tipo, produtos, fechar, aoSalvar }) {
    const entrada = tipo === 'entradas';

    const [produtoId, setProdutoId] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [valorUnitario, setValorUnitario] = useState('');
    const [observacao, setObservacao] = useState('');

    const [erro, setErro] = useState('');
    const [salvando, setSalvando] = useState(false);

    const produtoSelecionado = produtos.find(produto => String(produto.id) === produtoId);

    const saldoAtual = Number(produtoSelecionado?.quantidadeSaldo ?? 0);

    const quantidadeNumerica = Number(quantidade);

    const valorUnitarioCalculado = entrada ? Number(valorUnitario) : Number(produtoSelecionado?.precoVenda ?? 0);

    const valorTotal = quantidadeNumerica * valorUnitarioCalculado;

    const novoSaldo = entrada ? saldoAtual + quantidadeNumerica : saldoAtual - quantidadeNumerica;

    const saldoInsuficiente = !entrada && quantidadeNumerica > saldoAtual;

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    function formatarQuantidade(valor) {
        return Number(valor).toLocaleString('pt-BR', {
            maximumFractionDigits: 3
        });
    }

    function selecionarProduto(event) {
        setProdutoId(event.target.value);
        setQuantidade('');
        setValorUnitario('');
        setErro('');
    }

    async function salvar(event) {
        event.preventDefault();
        setErro('');

        if (!produtoSelecionado) {
            setErro('Selecione um produto.');
            return;
        }

        if (!Number.isFinite(quantidadeNumerica)
            || quantidadeNumerica <= 0) {

            setErro('Informe uma quantidade válida.');
            return;
        }

        if (saldoInsuficiente) {
            setErro('Saldo insuficiente em estoque.');
            return;
        }

        if (entrada && (
            valorUnitario === ''
            || !Number.isFinite(valorUnitarioCalculado)
            || valorUnitarioCalculado < 0
        )) {
            setErro('Informe um custo unitário válido.');
            return;
        }

        const dados = {
            produtoId: Number(produtoId),
            quantidade: quantidadeNumerica,
            observacao: observacao.trim()
        };

        if (entrada) {
            dados.valorUnitario = valorUnitarioCalculado;
        }

        try {

            setSalvando(true);

            await registrarMovimentacao(tipo, dados);

            aoSalvar();

        } catch (error) {

            setErro(error.message);

        } finally {

            setSalvando(false);
        }
    }

    return (
        <Modal titulo={entrada ? 'Nova entrada' : 'Nova saída'}
            fechar={() => {
                if (!salvando) fechar();
            }}
        >

            <form className="movimentacao-form" onSubmit={salvar}>

                <label htmlFor="produtoMovimentacao">
                    Produto
                </label>

                <select
                    id="produtoMovimentacao"
                    value={produtoId}
                    onChange={selecionarProduto}
                    required
                >

                    <option value="">
                        Selecione um produto
                    </option>

                    {produtos.map(produto => (

                        <option key={produto.id} value={produto.id}
                            disabled={
                                !entrada
                                && Number(produto.quantidadeSaldo) <= 0
                            }
                        >
                            {produto.nomeProduto} - {produto.codigoBarra}
                        </option>

                    ))}

                </select>

                {produtoSelecionado && (

                    <div className="movimentacao-saldo-atual">

                        <span>Saldo atual em estoque</span>

                        <strong>
                            {formatarQuantidade(saldoAtual)}
                            {' '}{produtoSelecionado.unidade}
                        </strong>

                    </div>

                )}

                <label htmlFor="quantidadeMovimentacao">
                    {entrada
                        ? 'Quantidade recebida'
                        : 'Quantidade vendida'}
                </label>

                <input
                    id="quantidadeMovimentacao"
                    type="number"
                    min="0.001"
                    step="0.001"
                    placeholder="Informe a quantidade"
                    value={quantidade}
                    onChange={event => setQuantidade(event.target.value)}
                    required
                />

                <label htmlFor="valorUnitarioMovimentacao">
                    {entrada
                        ? 'Custo unitário (R$)'
                        : 'Preço unitário (R$)'}
                </label>

                <input
                    id="valorUnitarioMovimentacao"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    value={
                        entrada
                            ? valorUnitario
                            : produtoSelecionado?.precoVenda ?? ''
                    }
                    onChange={event => setValorUnitario(event.target.value)}
                    readOnly={!entrada}
                    required
                />

                <label htmlFor="observacaoMovimentacao">
                    Observação
                </label>

                <textarea
                    id="observacaoMovimentacao"
                    placeholder="Informações adicionais (opcional)"
                    value={observacao}
                    onChange={event => setObservacao(event.target.value)}
                    rows={3}
                    maxLength={255}
                />

                {produtoSelecionado && (

                    <div className="movimentacao-previsao">

                        <div>

                            <span>Novo saldo previsto</span>

                            <strong
                                className={
                                    saldoInsuficiente
                                        ? 'saldo-insuficiente'
                                        : tipo
                                }
                            >
                                {formatarQuantidade(novoSaldo)}
                                {' '}{produtoSelecionado.unidade}
                            </strong>

                        </div>

                        <div>

                            <span>
                                {entrada ? 'Valor da entrada' : 'Valor da saída'}
                            </span>

                            <strong>
                                {formatarMoeda(valorTotal)}
                            </strong>

                        </div>

                    </div>

                )}

                {saldoInsuficiente && (

                    <p className="mensagem-erro">
                        A quantidade informada é superior ao saldo disponível.
                    </p>

                )}

                {erro && (
                    <p className="mensagem-erro">{erro}</p>
                )}

                <div className="movimentacao-form-actions">

                    <button
                        type="button"
                        className="movimentacao-btn-secondary"
                        onClick={fechar}
                        disabled={salvando}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="movimentacao-btn-primary"
                        disabled={
                            salvando || saldoInsuficiente || !produtoSelecionado
                        }
                    >
                        {salvando ? 'Registrando...' : entrada ? 'Registrar entrada' : 'Registrar saída'}
                    </button>

                </div>

            </form>

        </Modal>
    );
}

export default MovimentacaoForm;