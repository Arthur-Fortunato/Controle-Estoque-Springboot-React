import { useState } from 'react';

import Modal from '../../components/Modal/Modal';

import { cadastrarCategoria, atualizarCategoria } from '../../services/categoriaService';

function CategoriaForm({ categoria, fechar, aoSalvar }) {
    const [nome, setNome] = useState(categoria?.nomeCategoria || '');
    const [descricao, setDescricao] = useState(categoria?.descricao || '');
    const [erro, setErro] = useState('');
    const [salvando, setSalvando] = useState(false);

    async function salvar(event) {
        event.preventDefault();
        setErro('');

        if (!nome.trim()) {
            setErro('Informe o nome da categoria.');
            return;
        }

        const dados = {
            nomeCategoria: nome.trim(),
            descricao: descricao.trim()
        };

        try {
            setSalvando(true);

            if (categoria) {
                await atualizarCategoria(categoria.id, dados);
            } else {
                await cadastrarCategoria(dados);
            }

            aoSalvar();

        } catch (error) {
            setErro(error.message);

        } finally {
            setSalvando(false);
        }
    }

    return (
        <Modal titulo={categoria ? 'Editar categoria' : 'Nova categoria'}
            fechar={() => {
                if (!salvando) fechar();
            }}
        >

            <form className="categoria-form" onSubmit={salvar}>

                <label htmlFor="nomeCategoria">
                    Nome da categoria
                </label>

                <input
                    id="nomeCategoria"
                    type="text"
                    placeholder="Ex: Eletrônicos"
                    value={nome}
                    onChange={event => setNome(event.target.value)}
                    required
                />

                <label htmlFor="descricaoCategoria">
                    Descrição
                </label>

                <textarea
                    id="descricaoCategoria"
                    placeholder="Descreva a categoria..."
                    value={descricao}
                    onChange={event => setDescricao(event.target.value)}
                    rows={4}
                />

                {erro && (
                    <p className="mensagem-erro">{erro}</p>
                )}

                <div className="categoria-form-actions">

                    <button
                        type="button"
                        className="categoria-btn-secondary"
                        onClick={fechar}
                        disabled={salvando}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="categoria-btn-primary"
                        disabled={salvando}
                    >
                        {salvando ? 'Salvando...' : 'Salvar categoria'}
                    </button>

                </div>

            </form>

        </Modal>
    );
}

export default CategoriaForm;