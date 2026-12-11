import { useState, useEffect } from 'react';

import MainLayout from '../../components/MainLayout/MainLayout';
import StatCard from '../../components/StatCard/StatCard';

import { gerarRelatorio } from '../../services/relatorioService';
import { listarProdutos } from '../../services/produtoService';
import { listarCategorias } from '../../services/categoriaService';
import { exportarRelatorio } from '../../utils/exportarRelatorio';

import {
    Search,
    RotateCcw,
    ArrowDownToLine,
    ArrowUpFromLine,
    ClipboardList,
    FileSpreadsheet
} from 'lucide-react';

import './Relatorios.css';

const filtrosIniciais = {
    dataInicial: '',
    dataFinal: '',
    produtoId: '',
    categoriaId: '',
    tipo: ''
};

function Relatorios() {

    const [filtros, setFiltros] = useState(filtrosIniciais);
    const [produtos, setProdutos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [relatorio, setRelatorio] = useState(null);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [exportando, setExportando] = useState(false);

    useEffect(() => {
        carregarDados();
    }, []);

    async function carregarDados() {
        try {
            setCarregando(true);
            setErro('');

            const [dadosProdutos, dadosCategorias, dadosRelatorio] =
                await Promise.all([
                    listarProdutos(),
                    listarCategorias(),
                    gerarRelatorio()
                ]);

            setProdutos(dadosProdutos);
            setCategorias(dadosCategorias);
            setRelatorio(dadosRelatorio);

        } catch (error) {

            setErro(error.message);

        } finally {

            setCarregando(false);
        }
    }

    function alterarFiltro(event) {

        const { name, value } = event.target;

        setFiltros(filtrosAnteriores => ({
            ...filtrosAnteriores,
            [name]: value
        }));
    }

    async function consultarRelatorio(filtrosConsulta) {

        setErro('');

        if (
            filtrosConsulta.dataInicial &&
            filtrosConsulta.dataFinal &&
            filtrosConsulta.dataInicial > filtrosConsulta.dataFinal
        ) {

            setErro(
                'A data inicial não pode ser posterior à data final.'
            );

            return;
        }

        try {

            setCarregando(true);

            const dados = await gerarRelatorio(filtrosConsulta);

            setRelatorio(dados);

        } catch (error) {

            setErro(error.message);

        } finally {

            setCarregando(false);
        }
    }

    function realizarConsulta(event) {

        event.preventDefault();

        consultarRelatorio(filtros);
    }

    function limparFiltros() {

        setFiltros(filtrosIniciais);

        consultarRelatorio(filtrosIniciais);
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

    async function realizarExportacao() {
        try {
            setExportando(true);
            await exportarRelatorio(relatorio);
        } catch (error) {
            console.error(error);
            alert('Erro ao exportar relatório.');
        } finally {
            setExportando(false);
        }
    }

    return (

        <MainLayout titulo="Relatórios">

            <div className="relatorios-intro">

                <h1>Relatórios de estoque</h1>

                <p>
                    Consulte e acompanhe as movimentações
                    realizadas na empresa.
                </p>

            </div>

            <div className="relatorios-card">

                <h3>Filtros do relatório</h3>

                <form onSubmit={realizarConsulta}>

                    <div className="relatorios-filtros">

                        <div className="relatorio-campo">

                            <label htmlFor="dataInicial">
                                Data inicial
                            </label>

                            <input
                                id="dataInicial"
                                type="date"
                                name="dataInicial"
                                value={filtros.dataInicial}
                                onChange={alterarFiltro}
                            />

                        </div>

                        <div className="relatorio-campo">

                            <label htmlFor="dataFinal">
                                Data final
                            </label>

                            <input
                                id="dataFinal"
                                type="date"
                                name="dataFinal"
                                value={filtros.dataFinal}
                                onChange={alterarFiltro}
                            />

                        </div>

                        <div className="relatorio-campo">

                            <label htmlFor="produtoId">
                                Produto
                            </label>

                            <select
                                id="produtoId"
                                name="produtoId"
                                value={filtros.produtoId}
                                onChange={alterarFiltro}
                            >

                                <option value="">
                                    Todos os produtos
                                </option>

                                {produtos.map(produto => (

                                    <option
                                        key={produto.id}
                                        value={produto.id}
                                    >
                                        {produto.nomeProduto}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="relatorio-campo">

                            <label htmlFor="categoriaId">
                                Categoria
                            </label>

                            <select
                                id="categoriaId"
                                name="categoriaId"
                                value={filtros.categoriaId}
                                onChange={alterarFiltro}
                            >

                                <option value="">
                                    Todas as categorias
                                </option>

                                {categorias.map(categoria => (

                                    <option
                                        key={categoria.id}
                                        value={categoria.id}
                                    >
                                        {categoria.nomeCategoria}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="relatorio-campo">

                            <label htmlFor="tipo">
                                Tipo de movimentação
                            </label>

                            <select
                                id="tipo"
                                name="tipo"
                                value={filtros.tipo}
                                onChange={alterarFiltro}
                            >

                                <option value="">
                                    Todas as movimentações
                                </option>

                                <option value="ENTRADA">
                                    Entradas
                                </option>

                                <option value="SAIDA">
                                    Saídas
                                </option>

                            </select>

                        </div>

                    </div>

                    <div className="relatorios-actions">

                        <button
                            type="button"
                            className="relatorio-btn-secondary"
                            onClick={limparFiltros}
                            disabled={carregando}
                        >
                            <RotateCcw size={18} />
                            Limpar filtros
                        </button>

                        <button
                            type="submit"
                            className="relatorio-btn-primary"
                            disabled={carregando}
                        >
                            <Search size={18} />

                            {carregando
                                ? 'Consultando...'
                                : 'Gerar relatório'}

                        </button>

                    </div>

                </form>

            </div>

            {erro && (
                <p className="mensagem-erro">{erro}</p>
            )}

            {carregando ? (

                <p>Carregando relatório...</p>

            ) : !erro && relatorio && (

                <>

                    <div className="relatorios-resumo">

                        <StatCard
                            titulo="Total em compras"
                            valor={formatarMoeda(
                                relatorio.valorTotalEntradas
                            )}
                            descricao={
                                `${relatorio.totalEntradas} entradas registradas`
                            }
                            icone={ArrowDownToLine}
                            cor="blue"
                        />

                        <StatCard
                            titulo="Total em vendas"
                            valor={formatarMoeda(
                                relatorio.valorTotalSaidas
                            )}
                            descricao={
                                `${relatorio.totalSaidas} saídas registradas`
                            }
                            icone={ArrowUpFromLine}
                            cor="green"
                        />

                        <StatCard
                            titulo="Movimentações"
                            valor={relatorio.totalMovimentacoes}
                            descricao="Total de operações encontradas"
                            icone={ClipboardList}
                            cor="purple"
                        />

                    </div>

                    <div className="relatorios-card">

                        <div className="relatorios-table-header">

                        <h3>Resultado do relatório</h3>

                        <button type="button" className="relatorio-btn-exportar" onClick={realizarExportacao}disabled={
                                exportando || relatorio.movimentacoes.length === 0
                            }
                        >
                            <FileSpreadsheet size={18} />

                            {exportando ? 'Exportando...' : 'Exportar Excel'}

                        </button>

                    </div>

                        <div className="relatorios-table-container">

                            <table className="relatorios-table">

                                <thead>

                                    <tr>
                                        <th>Data e hora</th>
                                        <th>Produto</th>
                                        <th>Tipo</th>
                                        <th>Quantidade</th>
                                        <th>Valor unitário</th>
                                        <th>Valor total</th>
                                        <th>Saldo anterior</th>
                                        <th>Saldo posterior</th>
                                        <th>Responsável</th>
                                        <th>Observação</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {relatorio.movimentacoes.length === 0 ? (

                                        <tr>

                                            <td
                                                colSpan={10}
                                                className="relatorios-empty"
                                            >
                                                Nenhuma movimentação encontrada.
                                            </td>

                                        </tr>

                                    ) : (

                                        relatorio.movimentacoes.map(
                                            movimentacao => (

                                                <tr key={movimentacao.id}>

                                                    <td>
                                                        {formatarData(
                                                            movimentacao.dataMovimentacao
                                                        )}
                                                    </td>

                                                    <td>
                                                        {movimentacao.nomeProduto}
                                                    </td>

                                                    <td>

                                                        <span
                                                            className={
                                                                `relatorio-tipo ${
                                                                    movimentacao.tipo.toLowerCase()
                                                                }`
                                                            }
                                                        >
                                                            {movimentacao.tipo === 'ENTRADA'
                                                                ? 'Entrada'
                                                                : 'Saída'}
                                                        </span>

                                                    </td>

                                                    <td>
                                                        {movimentacao.quantidade}
                                                    </td>

                                                    <td>
                                                        {formatarMoeda(
                                                            movimentacao.valorUnitario
                                                        )}
                                                    </td>

                                                    <td>
                                                        {formatarMoeda(
                                                            movimentacao.valorTotal
                                                        )}
                                                    </td>

                                                    <td>
                                                        {movimentacao.saldoAnterior}
                                                    </td>

                                                    <td>
                                                        {movimentacao.saldoPosterior}
                                                    </td>

                                                    <td>
                                                        {movimentacao.nomeUsuario}
                                                    </td>

                                                    <td>
                                                        {movimentacao.observacao || '—'}
                                                    </td>

                                                </tr>

                                            )
                                        )

                                    )}

                                </tbody>

                            </table>

                        </div>

                        <div className="relatorios-footer">

                            {relatorio.totalMovimentacoes}
                            {' '}movimentações encontradas

                        </div>

                    </div>

                </>

            )}

        </MainLayout>

    );
}

export default Relatorios;