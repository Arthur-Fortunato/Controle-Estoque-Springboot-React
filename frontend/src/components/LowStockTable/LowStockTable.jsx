import { TriangleAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './LowStockTable.css';

function LowStockTable({ produtos }) {
    return (
        <div className="low-stock-card">

            <div className="low-stock-header">

                <div>
                    <h3>Produtos com estoque baixo</h3>
                    <p>Produtos que precisam de reposição</p>
                </div>

                <div className="low-stock-icon">
                    <TriangleAlert size={24} />
                </div>

            </div>

            <div className="low-stock-table-container">

                <table className="low-stock-table">

                    <thead>
                        <tr>
                            <th>Produto</th>
                            <th>Categoria</th>
                            <th>Saldo atual</th>
                            <th>Estoque mínimo</th>
                            <th>Situação</th>
                        </tr>
                    </thead>

                    <tbody>
                        {produtos.length === 0 && (
                            <tr>
                                <td colSpan={5} className="low-stock-empty">
                                    Nenhum produto abaixo do estoque mínimo.
                                </td>
                            </tr>
                        )}

                        {produtos.map((produto) => (
                            <tr key={produto.id}>

                                <td>{produto.nomeProduto}</td>

                                <td>{produto.categoria}</td>

                                <td>{produto.quantidadeSaldo}</td>

                                <td>{produto.estoqueMinimo}</td>

                                <td>
                                    <span className={
                                        produto.quantidadeSaldo === 0
                                            ? 'stock-status critical'
                                            : 'stock-status warning'
                                    }>
                                        {produto.quantidadeSaldo === 0
                                            ? 'Sem estoque'
                                            : 'Estoque baixo'}
                                    </span>
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

            <div className="low-stock-footer">
                <Link to="/produtos">
                    Ver todos os produtos
                    <ArrowRight size={16} />
                </Link>
            </div>

        </div>
    );
}

export default LowStockTable;