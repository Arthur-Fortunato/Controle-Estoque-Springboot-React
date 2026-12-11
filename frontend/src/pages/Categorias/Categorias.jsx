import { useState, useEffect } from 'react';

import MainLayout from '../../components/MainLayout/MainLayout';
import { listarCategorias, excluirCategoria } from '../../services/categoriaService';
import CategoriaForm from './CategoriaForm';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';

import './Categorias.css';

function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [pesquisa, setPesquisa] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [modalAberto, setModalAberto] = useState(false);
    const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
    const [excluindo, setExcluindo] = useState(false);

    useEffect(() => {
        carregarCategorias();
    }, []);

    async function carregarCategorias() {

        try {
            setCarregando(true);
            setErro('');

            const dados = await listarCategorias();
            setCategorias(dados);

        } catch (error) {
            setErro(error.message);

        } finally {
            setCarregando(false);
        }
    }

    const categoriasFiltradas = categorias.filter(
        categoria => categoria.nomeCategoria.toLowerCase().includes(pesquisa.toLowerCase())
    );

    function abrirCadastro() {
        setCategoriaSelecionada(null);
        setModalAberto(true);
    }

    function abrirEdicao(categoria) {
        setCategoriaSelecionada(categoria);
        setModalAberto(true);
    }

    function fecharModal() {
        setModalAberto(false);
        setCategoriaSelecionada(null);
    }

    function aoSalvarCategoria() {
        fecharModal();
        carregarCategorias();
    }

    async function realizarExclusao(categoria) {
        const confirmou = window.confirm(
            `Deseja excluir a categoria "${categoria.nomeCategoria}"?`
        );

        if (!confirmou) {
            return;
        }

        try {
            setExcluindo(true);
            setErro('');

            await excluirCategoria(categoria.id);
            await carregarCategorias();

        } catch (error) {
            setErro(error.message);

        } finally {
            setExcluindo(false);
        }
    }

    return (
        <MainLayout titulo="Categorias">

            <div className="categorias-intro">

                <div>
                    <h1>Categorias</h1>
                    <p>Gerencie as categorias dos seus produtos.</p>
                </div>

                <button className="categoria-btn-primary" onClick={abrirCadastro}>
                    <Plus size={20} />
                    Nova categoria
                </button>

            </div>

            <div className="categorias-card">

                <div className="categorias-search">
                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Buscar categoria..."
                        value={pesquisa}
                        onChange={event => setPesquisa(event.target.value)}
                    />
                </div>

                {erro && (
                    <p className="mensagem-erro">{erro}</p>
                )}

                <table className="categorias-table">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Descrição</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {carregando ? (
                            <tr>
                                <td colSpan={4} className="categorias-empty">
                                    Carregando categorias...
                                </td>
                            </tr>
                        ) : !erro && categoriasFiltradas.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="categorias-empty">
                                    Nenhuma categoria encontrada.
                                </td>
                            </tr>
                        ) : (
                            categoriasFiltradas.map(categoria => (
                                <tr key={categoria.id}>

                                    <td>{categoria.id}</td>

                                    <td>{categoria.nomeCategoria}</td>

                                    <td>{categoria.descricao || '—'}</td>

                                    <td>
                                        <div className="categorias-actions">

                                            <button className="categoria-edit" title="Editar categoria" onClick={() => abrirEdicao(categoria)}>
                                                <Pencil size={18} />
                                            </button>

                                            <button className="categoria-delete" title="Excluir categoria" onClick={() => realizarExclusao(categoria)} disabled={excluindo}>
                                                <Trash2 size={18} />
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))
                        )}

                    </tbody>

                </table>

                <div className="categorias-footer">
                    Exibindo {categoriasFiltradas.length} de
                    {' '}{categorias.length} categorias
                </div>

            </div>

            {modalAberto && (
                <CategoriaForm categoria={categoriaSelecionada} fechar={fecharModal} aoSalvar={aoSalvarCategoria}/>
            )}
        </MainLayout>
    );
}

export default Categorias;