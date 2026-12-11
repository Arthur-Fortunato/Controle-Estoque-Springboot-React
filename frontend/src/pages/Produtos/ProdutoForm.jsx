import { useState } from 'react';

import Modal from '../../components/Modal/Modal';

import { cadastrarProduto, atualizarProduto } from '../../services/produtoService';

function ProdutoForm({ produto, categorias, fechar, aoSalvar }) {
    const [nomeProduto, setNomeProduto] = useState(
        produto?.nomeProduto ?? ''
    );

    const [codigoBarra, setCodigoBarra] = useState(
        produto?.codigoBarra ?? ''
    );

    const [categoriaId, setCategoriaId] = useState(
        produto?.categoria?.id ?? ''
    );

    const [unidade, setUnidade] = useState(
        produto?.unidade ?? 'UN'
    );

    const [estoqueMinimo, setEstoqueMinimo] = useState(
        produto?.estoqueMinimo ?? 0
    );

    const [precoVenda, setPrecoVenda] = useState(
        produto?.precoVenda ?? ''
    );

    const [erro, setErro] = useState('');
    const [salvando, setSalvando] = useState(false);

    async function salvar(event) {

        event.preventDefault();
        setErro('');

        if (!nomeProduto.trim() || !codigoBarra.trim()) {
            setErro('Preencha os campos obrigatórios.');
            return;
        }

        if (!categoriaId) {
            setErro('Selecione uma categoria.');
            return;
        }

        const dados = {
            nomeProduto: nomeProduto.trim(),
            codigoBarra: codigoBarra.trim(),
            categoriaId: Number(categoriaId),
            unidade: unidade,
            estoqueMinimo: Number(estoqueMinimo),
            precoVenda: Number(precoVenda)
        };

        try {

            setSalvando(true);

            if (produto) {
                await atualizarProduto(produto.id, dados);
            } else {
                await cadastrarProduto(dados);
            }

            aoSalvar();

        } catch (error) {
            setErro(error.message);

        } finally {
            setSalvando(false);
        }
    }

    return (
        <Modal
            titulo={produto ? 'Editar produto' : 'Novo produto'}
            fechar={() => {
                if (!salvando) fechar();
            }}
        >

            <form className="produto-form" onSubmit={salvar}>

                <label htmlFor="nomeProduto">
                    Nome do produto
                </label>

                <input
                    id="nomeProduto"
                    type="text"
                    placeholder="Ex: Mouse USB"
                    value={nomeProduto}
                    onChange={event => setNomeProduto(event.target.value)}
                    required
                />

                <label htmlFor="codigoBarra">
                    Código de barras
                </label>

                <input
                    id="codigoBarra"
                    type="text"
                    placeholder="Informe o código de barras"
                    value={codigoBarra}
                    onChange={event => setCodigoBarra(event.target.value)}
                    required
                />

                <label htmlFor="categoriaProduto">
                    Categoria
                </label>

                <select
                    id="categoriaProduto"
                    value={categoriaId}
                    onChange={event => setCategoriaId(event.target.value)}
                    required
                >

                    <option value="">Selecione uma categoria</option>

                    {categorias.map(categoria => (
                        <option
                            key={categoria.id}
                            value={categoria.id}
                        >
                            {categoria.nomeCategoria}
                        </option>
                    ))}

                </select>

                <div className="produto-form-grid">

                    <div className="produto-form-field">

                        <label htmlFor="unidade">Unidade</label>

                        <select
                            id="unidade"
                            value={unidade}
                            onChange={event => setUnidade(event.target.value)}
                            required
                        >
                            <option value="UN">Unidade (UN)</option>
                            <option value="KG">Quilograma (KG)</option>
                            <option value="G">Grama (G)</option>
                            <option value="L">Litro (L)</option>
                            <option value="M">Metro (M)</option>
                            <option value="CX">Caixa (CX)</option>
                            <option value="PCT">Pacote (PCT)</option>
                        </select>

                    </div>

                    <div className="produto-form-field">

                        <label htmlFor="estoqueMinimo">
                            Estoque mínimo
                        </label>

                        <input
                            id="estoqueMinimo"
                            type="number"
                            min="0"
                            step="1"
                            value={estoqueMinimo}
                            onChange={event => setEstoqueMinimo(event.target.value)}
                            required
                        />

                    </div>

                </div>

                <label htmlFor="precoVenda">
                    Preço de venda (R$)
                </label>

                <input
                    id="precoVenda"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0,00"
                    value={precoVenda}
                    onChange={event => setPrecoVenda(event.target.value)}
                    required
                />

                {!produto && (
                    <p className="produto-form-info">
                        O saldo inicial será zero. Registre uma entrada
                        para adicionar mercadorias ao estoque.
                    </p>
                )}

                {erro && (
                    <p className="mensagem-erro">{erro}</p>
                )}

                <div className="produto-form-actions">

                    <button
                        type="button"
                        className="produto-btn-secondary"
                        onClick={fechar}
                        disabled={salvando}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="produto-btn-primary"
                        disabled={salvando}
                    >
                        {salvando ? 'Salvando...' : 'Salvar produto'}
                    </button>

                </div>

            </form>

        </Modal>
    );
}

export default ProdutoForm;