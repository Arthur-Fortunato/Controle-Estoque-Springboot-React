import { useState, useEffect } from 'react';

import MainLayout from '../../components/MainLayout/MainLayout';
import MovimentacaoForm from './MovimentacoesForm';

import { listarMovimentacoes } from '../../services/movimentacaoService';
import { listarProdutos } from '../../services/produtoService';
import {
    Plus,
    Search,
    ArrowDownToLine,
    ArrowUpFromLine,
    Package,
    Wallet
} from 'lucide-react';

import './Movimentacoes.css';

function Movimentacoes({ tipo }) {
    const entrada = tipo === 'entradas';

    const titulo = entrada ? 'Entradas de estoque' : 'Saídas de estoque';

    const [movimentacoes, setMovimentacoes] = useState([]);
    const [produtos, setProdutos] = useState([]);
    const [pesquisa, setPesquisa] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [modalAberto, setModalAberto] = useState(false);

    useEffect(() => {
        carregarDados();
    }, [tipo]);

    async function carregarDados() {
        try {
            setCarregando(true);
            setErro('');

            const [dadosMovimentacoes, dadosProdutos] = await Promise.all([listarMovimentacoes(tipo), listarProdutos()]);

            setMovimentacoes(dadosMovimentacoes);
            setProdutos(dadosProdutos);

        } catch (error) {
            setErro(error.message);
        } finally {
            setCarregando(false);
        }
    }

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    function formatarData(data) {
        return new Date(data).toLocaleString('pt-BR');
    }

    const quantidadeTotal = movimentacoes.reduce((total, movimentacao) => total + Number(movimentacao.quantidade), 0);

    const valorTotal = movimentacoes.reduce((total, movimentacao) => total + Number(movimentacao.valorTotal), 0);

    const movimentacoesFiltradas = movimentacoes.filter(movimentacao => movimentacao.nomeProduto.toLowerCase().includes(pesquisa.toLowerCase()));

    const IconeMovimentacao = entrada ? ArrowDownToLine : ArrowUpFromLine;


    function abrirModal() {
        setModalAberto(true);
    }

    function fecharModal() {
        setModalAberto(false);
    }

    function aoSalvarMovimentacao() {
        fecharModal();
        carregarDados();
    }

    return (
        <MainLayout titulo={titulo}>

            <div className="movimentacoes-intro">

                <div>
                    <h1>{titulo}</h1>

                    <p>
                        {entrada ? 'Registre e acompanhe o recebimento de mercadorias.' : 'Registre e acompanhe a saída de mercadorias.'}
                    </p>
                </div>

                <button className="movimentacao-btn-primary" onClick={abrirModal} disabled={
                        carregando || !!erro || produtos.length === 0
                    }
                >
                    <Plus size={20} />

                    {entrada ? 'Nova entrada' : 'Nova saída'}
                </button>

            </div>

            <div className="movimentacoes-resumo">

                <div className="movimentacao-indicador">

                    <div className={`movimentacao-icone ${tipo}`}>
                        <IconeMovimentacao size={24} />
                    </div>

                    <span>
                        {entrada ? 'Entradas registradas' : 'Saídas registradas'}
                    </span>

                    <strong>{movimentacoes.length}</strong>

                </div>

                <div className="movimentacao-indicador">

                    <div className={`movimentacao-icone ${tipo}`}>
                        <Package size={24} />
                    </div>

                    <span>Quantidade movimentada</span>

                    <strong>{quantidadeTotal}</strong>

                </div>

                <div className="movimentacao-indicador">

                    <div className={`movimentacao-icone ${tipo}`}>
                        <Wallet size={24} />
                    </div>

                    <span>
                        {entrada ? 'Valor total das entradas' : 'Valor total das saídas'}
                    </span>

                    <strong>{formatarMoeda(valorTotal)}</strong>

                </div>

            </div>

            <div className="movimentacoes-card">

                <div className="movimentacoes-search">

                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Buscar produto..."
                        value={pesquisa}
                        onChange={event => setPesquisa(event.target.value)}
                    />

                </div>

                {erro && (
                    <p className="mensagem-erro">{erro}</p>
                )}

                <div className="movimentacoes-table-container">

                    <table className="movimentacoes-table">

                        <thead>
                            <tr>
                                <th>Produto</th>
                                <th>Quantidade</th>
                                <th>
                                    {entrada ? 'Custo unitário' : 'Preço unitário'}
                                </th>
                                <th>Valor total</th>
                                <th>Saldo anterior</th>
                                <th>Saldo posterior</th>
                                <th>Responsável</th>
                                <th>Data e hora</th>
                                <th>Observação</th>
                            </tr>
                        </thead>

                        <tbody>

                            {carregando ? (
                                <tr>
                                    <td colSpan={9} className="movimentacoes-empty">
                                        Carregando movimentações...
                                    </td>
                                </tr>
                            ) : erro ? (
                                <tr>
                                    <td colSpan={9} className="movimentacoes-empty">
                                        Não foi possível carregar os dados.
                                    </td>
                                </tr>
                            ) : movimentacoesFiltradas.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="movimentacoes-empty">
                                        Nenhuma movimentação encontrada.
                                    </td>
                                </tr>
                            ) : (
                                movimentacoesFiltradas.map(movimentacao => (

                                    <tr key={movimentacao.id}>

                                        <td>{movimentacao.nomeProduto}</td>

                                        <td>
                                            <span className={`movimentacao-quantidade ${tipo}`}>
                                                {entrada ? '+' : '-'}
                                                {movimentacao.quantidade}
                                            </span>
                                        </td>

                                        <td>
                                            {formatarMoeda(movimentacao.valorUnitario)}
                                        </td>

                                        <td>
                                            {formatarMoeda(movimentacao.valorTotal)}
                                        </td>

                                        <td>{movimentacao.saldoAnterior}</td>

                                        <td>{movimentacao.saldoPosterior}</td>

                                        <td>{movimentacao.nomeUsuario}</td>

                                        <td>
                                            {formatarData(movimentacao.dataMovimentacao)}
                                        </td>

                                        <td>{movimentacao.observacao || '—'}</td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

                <div className="movimentacoes-footer">
                    Exibindo {movimentacoesFiltradas.length} de
                    {' '}{movimentacoes.length} movimentações
                </div>

            </div>
            
            {modalAberto && (
                <MovimentacaoForm
                    tipo={tipo}
                    produtos={produtos}
                    fechar={fecharModal}
                    aoSalvar={aoSalvarMovimentacao}
                />
            )}
            
        </MainLayout>
    );
}

export default Movimentacoes;