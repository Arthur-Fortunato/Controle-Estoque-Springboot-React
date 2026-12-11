import { useState, useEffect } from 'react';
import { listarProdutos, excluirProduto } from '../../services/produtoService';
import { listarCategorias } from '../../services/categoriaService';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';

import MainLayout from '../../components/MainLayout/MainLayout';
import ProdutoForm from './ProdutoForm';

import './Produtos.css';

function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [pesquisa, setPesquisa] = useState('');
    const [categoriaFiltro, setCategoriaFiltro] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [modalAberto, setModalAberto] = useState(false);
    const [produtoSelecionado, setProdutoSelecionado] = useState(null);
    const [excluindo, setExcluindo] = useState(false);
    const [erroAcao, setErroAcao] = useState('');

    useEffect(() => {
        carregarDados();
    }, []);

    async function carregarDados() {

        try {
            setCarregando(true);
            setErro('');

            const [dadosProdutos, dadosCategorias] = await Promise.all([
                listarProdutos(),
                listarCategorias()
            ]);

            setProdutos(dadosProdutos);
            setCategorias(dadosCategorias);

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

    function obterSituacao(produto) {

        if (produto.quantidadeSaldo === 0) {
            return {
                texto: 'Sem estoque',
                classe: 'critical'
            };
        }

        if (produto.quantidadeSaldo < produto.estoqueMinimo) {
            return {
                texto: 'Estoque baixo',
                classe: 'warning'
            };
        }

        return {
            texto: 'Normal',
            classe: 'normal'
        };
    }

    const produtosFiltrados = produtos.filter(produto => {

        const correspondePesquisa =
            produto.nomeProduto.toLowerCase()
                .includes(pesquisa.toLowerCase()) ||
            produto.codigoBarra.includes(pesquisa);

        const correspondeCategoria =
            categoriaFiltro === '' ||
            String(produto.categoria.id) === categoriaFiltro;

        return correspondePesquisa && correspondeCategoria;
    });

    function abrirCadastro() {
        setErroAcao('');
        setProdutoSelecionado(null);
        setModalAberto(true);
    }

    function abrirEdicao(produto) {
        setErroAcao('');
        setProdutoSelecionado(produto);
        setModalAberto(true);
    }

    function fecharModal() {
        setModalAberto(false);
        setProdutoSelecionado(null);
    }

    function aoSalvarProduto() {
        fecharModal();
        carregarDados();
    }

    async function realizarExclusao(produto) {

        const confirmou = window.confirm(
            `Deseja excluir o produto "${produto.nomeProduto}"?`
        );

        if (!confirmou) {
            return;
        }

        try {

            setExcluindo(true);
            setErroAcao('');

            await excluirProduto(produto.id);
            await carregarDados();

        } catch (error) {
            setErroAcao(error.message);

        } finally {
            setExcluindo(false);
        }
    }

    return (
        <MainLayout titulo="Produtos">

            <div className="produtos-intro">

                <div>
                    <h1>Produtos</h1>
                    <p>
                        Gerencie os produtos e acompanhe os saldos do estoque.
                    </p>
                </div>

                <button className="produto-btn-primary" onClick={abrirCadastro} disabled={carregando || categorias.length === 0}>
                    <Plus size={20} />
                    Novo produto
                </button>

            </div>

            <div className="produtos-card">

                <div className="produtos-filtros">

                    <div className="produtos-search">

                        <Search size={20} />

                        <input
                            type="text"
                            placeholder="Buscar produto ou código..."
                            value={pesquisa}
                            onChange={event => setPesquisa(event.target.value)}
                        />

                    </div>

                    <select
                        className="produtos-select"
                        value={categoriaFiltro}
                        onChange={event => setCategoriaFiltro(event.target.value)}
                    >

                        <option value="">Todas as categorias</option>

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

                {erro && (
                    <p className="mensagem-erro">{erro}</p>
                )}

                {erroAcao && (
                    <p className="mensagem-erro">{erroAcao}</p>
                )}

                <div className="produtos-table-container">

                    <table className="produtos-table">

                        <thead>
                            <tr>
                                <th>Produto</th>
                                <th>Código de barras</th>
                                <th>Categoria</th>
                                <th>Unidade</th>
                                <th>Saldo</th>
                                <th>Custo médio</th>
                                <th>Preço de venda</th>
                                <th>Situação</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>

                            {carregando ? (
                                <tr>
                                    <td colSpan={9} className="produtos-empty">
                                        Carregando produtos...
                                    </td>
                                </tr>
                            ) : erro ? (
                                <tr>
                                    <td colSpan={9} className="produtos-empty">
                                        Não foi possível carregar os produtos.
                                    </td>
                                </tr>
                            ) : produtosFiltrados.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="produtos-empty">
                                        Nenhum produto encontrado.
                                    </td>
                                </tr>
                            ) : (
                                produtosFiltrados.map(produto => {

                                    const situacao = obterSituacao(produto);

                                    return (
                                        <tr key={produto.id}>

                                            <td>{produto.nomeProduto}</td>

                                            <td>{produto.codigoBarra}</td>

                                            <td>
                                                {produto.categoria.nomeCategoria}
                                            </td>

                                            <td>{produto.unidade}</td>

                                            <td>{produto.quantidadeSaldo}</td>

                                            <td>
                                                {formatarMoeda(produto.custoMedio)}
                                            </td>

                                            <td>
                                                {formatarMoeda(produto.precoVenda)}
                                            </td>

                                            <td>
                                                <span className={`produto-status ${situacao.classe}`}>
                                                    {situacao.texto}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="produtos-actions">

                                                    <button className="produto-edit" title="Editar produto" onClick={() => abrirEdicao(produto)}>
                                                        <Pencil size={18} />
                                                    </button>

                                                    <button className="produto-delete" title="Excluir produto" onClick={() => realizarExclusao(produto)} disabled={excluindo}>
                                                        <Trash2 size={18} />
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })
                            )}

                        </tbody>

                    </table>

                </div>

                <div className="produtos-footer">
                    Exibindo {produtosFiltrados.length} de
                    {' '}{produtos.length} produtos
                </div>

            </div>
        {modalAberto && (
            <ProdutoForm
                produto={produtoSelecionado}
                categorias={categorias}
                fechar={fecharModal}
                aoSalvar={aoSalvarProduto}
            />
        )}
        </MainLayout>
    );
}

export default Produtos;